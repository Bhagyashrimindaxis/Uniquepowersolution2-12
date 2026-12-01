/**
 * ============================================================================
 * MindAxis CRM Integration Client & WhatsApp Enquiry Workflow
 * Unique Power Solution
 * ============================================================================
 * Endpoints:
 *   - POST https://api.mindaxissoftware.com/api/website-enquiries
 *   - POST https://api.mindaxissoftware.com/api/whatsapp-enquiries
 *   - POST https://api.mindaxissoftware.com/api/website-interactions
 * 
 * Company Code: CMP#135 (centralized in assets/js/crm-config.js)
 */

(function () {
  'use strict';

  // 1. Resolve Configuration
  const config = (typeof window !== 'undefined' && window.MINDAXIS_CRM_CONFIG) ? window.MINDAXIS_CRM_CONFIG : {
    baseUrl: 'https://api.mindaxissoftware.com/api',
    companyCode: 'CMP#135',
    business: {
      companyName: 'Unique Power Solution',
      whatsappNumber: '919372228042',
      whatsappNumbers: [
        { number: '919372228042', display: '+91 9372228042', label: 'Primary Technical Support & Sales' },
        { number: '919881404838', display: '+91 9881404838', label: 'Direct Support & Service' }
      ],
      phones: ['+91 9372228042', '+91 9881404838'],
      email: 'uniquepowersolution2017@gmail.com',
      website: 'https://uniquepowersolutionllp.com',
      address: 'BHAGYALAKSHMI BANGLOW, Plot No-31, Sr.no.-68, Arjun Nagar, Ambegaon bk, near lada organics pvt.ltd. Jambhulwadi, Tal: Haveli, Pune, Maharashtra 411046'
    },
    products: [
      'Industrial Online UPS (1 kVA - 500 kVA)',
      'Online Double Conversion UPS',
      '3 Phase Online UPS Systems',
      'Online UPS with Isolation Transformer',
      'Air Cooled Servo Voltage Stabilizers',
      'Oil Cooled Servo Voltage Stabilizers',
      'Digital Voltage Stabilizers',
      'Constant Voltage Transformers (CVT)',
      '3-Phase CVT Systems',
      'SMPS Power Supply Units',
      'Electronic Water Conditioners & Softeners',
      'Industrial Transformers',
      'UPS AMC & Maintenance Support',
      'General Technical Inquiry / Quotation'
    ],
    endpoints: {
      websiteEnquiries: '/website-enquiries',
      whatsappEnquiries: '/whatsapp-enquiries',
      websiteInteractions: '/website-interactions'
    },
    interactionTypes: {
      whatsapp: 'WhatsAppClick',
      call: 'CallClick',
      email: 'EmailClick',
      quote: 'QuoteClick',
      enquiry: 'EnquiryClick'
    },
    timeoutMs: 12000
  };

  // Helper to safely construct full endpoint URL avoiding double /api or double slashes
  function buildEndpointUrl(endpointPath) {
    const base = (config.baseUrl || 'https://api.mindaxissoftware.com/api').replace(/\/+$/, '');
    let ep = (endpointPath || '').replace(/^\/+/, '');
    if (base.endsWith('/api') && ep.startsWith('api/')) {
      ep = ep.slice(4);
    }
    return base + '/' + ep;
  }

  // 2. Ensure CSS is dynamically attached
  function ensureCrmCss() {
    if (typeof document === 'undefined') return;
    if (!document.querySelector('link[href*="crm-modal.css"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'assets/css/crm-modal.css';
      document.head.appendChild(link);
    }
  }
  ensureCrmCss();

  // 3. Extract human-readable error from ASP.NET Core ProblemDetails or JSON
  function extractErrorMessage(errorData, fallback) {
    if (!fallback) fallback = 'Server error. Please try again.';
    if (!errorData) return fallback;

    if (typeof errorData === 'string') {
      try {
        errorData = JSON.parse(errorData);
      } catch (_) {
        return errorData;
      }
    }

    if (errorData.errors && typeof errorData.errors === 'object') {
      const messages = [];
      Object.keys(errorData.errors).forEach(function (key) {
        const val = errorData.errors[key];
        if (Array.isArray(val)) messages.push(val.join(' '));
        else if (typeof val === 'string') messages.push(val);
      });
      if (messages.length > 0) return messages.join(' ');
    }

    if (errorData.detail) return errorData.detail;
    if (errorData.title) return errorData.title;
    if (errorData.message) return errorData.message;

    return fallback;
  }

  // 4. Safe Fetch with Timeout
  async function fetchWithTimeout(url, options = {}) {
    const timeout = config.timeoutMs || 12000;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal
      });
      return response;
    } catch (err) {
      if (err.name === 'AbortError') {
        throw new Error('Connection timed out after ' + (timeout / 1000) + ' seconds. Please check your internet connection.');
      }
      if (err.message && (err.message.toLowerCase().includes('failed to fetch') || err.message.toLowerCase().includes('networkerror'))) {
        throw new Error('Network connection failed or origin blocked by CORS.');
      }
      throw err;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  // 5. Interaction Tracking Deduplicator (Debounce 5 seconds)
  const recentInteractions = new Map();

  // 6. MindAxis CRM Service Object
  const MindAxisCRM = {
    config: config,
    buildEndpointUrl: buildEndpointUrl,

    /**
     * Build structured human-readable CRM message with additional key-value pairs
     */
    buildCrmMessage({ primaryMessage, extraFields }) {
      const parts = [];
      if (primaryMessage && primaryMessage.trim()) {
        parts.push(primaryMessage.trim());
      }
      if (extraFields && typeof extraFields === 'object') {
        const extraLines = [];
        Object.keys(extraFields).forEach(key => {
          const val = extraFields[key];
          if (val === undefined || val === null || val === '') return;
          if (Array.isArray(val)) {
            if (val.length === 0) return;
            extraLines.push(`${key}: ${val.join(', ')}`);
          } else if (typeof val === 'boolean') {
            extraLines.push(`${key}: ${val ? 'Yes' : 'No'}`);
          } else {
            const strVal = String(val).trim();
            if (strVal && strVal !== 'N/A') {
              extraLines.push(`${key}: ${strVal}`);
            }
          }
        });
        if (extraLines.length > 0) {
          if (parts.length > 0) parts.push('');
          parts.push(extraLines.join('\n'));
        }
      }
      return parts.join('\n');
    },

    /**
     * Construct WhatsApp deep link URL
     */
    buildWhatsAppUrl({ phone, message }) {
      const targetPhone = phone || (config.business && config.business.whatsappNumber) || '919372228042';
      const cleanPhone = String(targetPhone).replace(/[^0-9]/g, '');
      const encodedMsg = encodeURIComponent(message || 'Hello Unique Power Solution, I would like to make an inquiry.');
      return `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
    },

    /**
     * POST /website-enquiries
     * Payload: { companyCode, name, phoneNumber, email, message }
     */
    async sendWebsiteEnquiry({ name, phoneNumber, email, message }) {
      const cleanPhone = String(phoneNumber || '').replace(/[^0-9]/g, '').slice(-10);
      const payload = {
        companyCode: config.companyCode,
        name: (name || '').trim(),
        phoneNumber: cleanPhone,
        email: (email || '').trim(),
        message: (message || '').trim()
      };

      const url = buildEndpointUrl(config.endpoints.websiteEnquiries);

      try {
        const response = await fetchWithTimeout(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        let data = null;
        try {
          data = await response.json();
        } catch (_) {}

        if (!response.ok) {
          const msg = extractErrorMessage(data, `Server returned HTTP ${response.status}`);
          return { success: false, status: response.status, error: msg, data };
        }

        // Fire interaction tracking in the background
        this.trackInteraction(config.interactionTypes.enquiry);

        return { success: true, status: response.status, data };
      } catch (err) {
        return { success: false, status: 0, error: err.message, data: null };
      }
    },

    /**
     * POST /whatsapp-enquiries
     * Payload: { companyCode, name, phoneNumber, service }
     */
    async sendWhatsAppEnquiry({ name, phoneNumber, service }) {
      const cleanPhone = String(phoneNumber || '').replace(/[^0-9]/g, '').slice(-10);
      const payload = {
        companyCode: config.companyCode,
        name: (name || '').trim(),
        phoneNumber: cleanPhone,
        service: (service || '').trim()
      };

      const url = buildEndpointUrl(config.endpoints.whatsappEnquiries);

      try {
        const response = await fetchWithTimeout(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        let data = null;
        try {
          data = await response.json();
        } catch (_) {}

        if (!response.ok) {
          const msg = extractErrorMessage(data, `Server returned HTTP ${response.status}`);
          return { success: false, status: response.status, error: msg, data };
        }

        this.trackInteraction(config.interactionTypes.whatsapp);

        return { success: true, status: response.status, data };
      } catch (err) {
        return { success: false, status: 0, error: err.message, data: null };
      }
    },

    /**
     * POST /website-interactions
     * Payload: { companyCode, interactionType }
     * Non-blocking with debounce
     */
    trackInteraction(interactionType) {
      if (!interactionType) return;
      const now = Date.now();
      const last = recentInteractions.get(interactionType) || 0;
      if (now - last < 5000) {
        return; // Debounced
      }
      recentInteractions.set(interactionType, now);

      const payload = {
        companyCode: config.companyCode,
        interactionType: interactionType
      };

      const url = buildEndpointUrl(config.endpoints.websiteInteractions);

      fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(() => {});
    },

    /**
     * Show UI Toast
     */
    showToast(title, message, type = 'success') {
      let container = document.getElementById('crmToastContainer');
      if (!container) {
        container = document.createElement('div');
        container.id = 'crmToastContainer';
        container.className = 'crm-toast-container';
        document.body.appendChild(container);
      }

      const toast = document.createElement('div');
      toast.className = `crm-toast crm-toast-${type}`;
      const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';

      toast.innerHTML = `
        <div class="crm-toast-icon"><i class="fa-solid ${icon}"></i></div>
        <div class="crm-toast-content">
          <div class="crm-toast-title">${title}</div>
          <div class="crm-toast-message">${message}</div>
        </div>
        <button class="crm-toast-close" aria-label="Close">&times;</button>
      `;

      container.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add('crm-toast-show'));

      const removeToast = () => {
        toast.classList.remove('crm-toast-show');
        setTimeout(() => toast.remove(), 300);
      };

      toast.querySelector('.crm-toast-close').addEventListener('click', removeToast);
      setTimeout(removeToast, 4500);
    },

    /**
     * Open the responsive WhatsApp CRM modal
     */
    openWhatsAppModal({ defaultService = '', source = 'Website' } = {}) {
      let modalBackdrop = document.getElementById('crmWhatsAppModal');
      if (!modalBackdrop) {
        this.initWhatsAppModalDOM();
        modalBackdrop = document.getElementById('crmWhatsAppModal');
      }

      const serviceSelect = document.getElementById('crmWaService');
      if (serviceSelect && defaultService) {
        let match = '';
        for (let i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].value.toLowerCase().includes(defaultService.toLowerCase())) {
            match = serviceSelect.options[i].value;
            break;
          }
        }
        if (match) serviceSelect.value = match;
      }

      const alertBox = document.getElementById('crmWaAlert');
      if (alertBox) {
        alertBox.style.display = 'none';
        alertBox.className = 'crm-modal-alert';
      }

      modalBackdrop.classList.add('crm-active');
      document.body.style.overflow = 'hidden';

      setTimeout(() => {
        const nameInput = document.getElementById('crmWaName');
        if (nameInput) nameInput.focus();
      }, 100);
    },

    /**
     * Close the WhatsApp CRM modal
     */
    closeWhatsAppModal() {
      const modalBackdrop = document.getElementById('crmWhatsAppModal');
      if (modalBackdrop) {
        modalBackdrop.classList.remove('crm-active');
        document.body.style.overflow = '';
      }
    },

    /**
     * Create WhatsApp Modal DOM structure once
     */
    initWhatsAppModalDOM() {
      if (document.getElementById('crmWhatsAppModal')) return;

      const productOptions = (config.products || []).map(p => `<option value="${p}">${p}</option>`).join('\n');

      const modalHtml = `
      <div class="crm-modal-backdrop" id="crmWhatsAppModal" role="dialog" aria-modal="true" aria-labelledby="crmWaTitle">
        <div class="crm-modal-dialog">
          <div class="crm-modal-header">
            <div class="crm-modal-header-content">
              <div class="crm-modal-icon-badge">
                <i class="fa-brands fa-whatsapp"></i>
              </div>
              <div class="crm-modal-title-wrap">
                <h3 id="crmWaTitle">WhatsApp Technical Desk</h3>
                <p>Connect instantly with Unique Power Solution engineers</p>
              </div>
            </div>
            <button class="crm-modal-close-btn" id="crmWaCloseBtn" aria-label="Close modal">&times;</button>
          </div>

          <div class="crm-modal-body">
            <div id="crmWaAlert" class="crm-modal-alert"></div>

            <form id="crmWaForm" novalidate>
              <div class="crm-form-group">
                <label class="crm-form-label" for="crmWaName">Your Full Name <span class="crm-required">*</span></label>
                <div class="crm-input-wrapper">
                  <i class="fa-solid fa-user crm-input-icon"></i>
                  <input type="text" id="crmWaName" name="name" class="crm-form-input" placeholder="e.g. Rahul Sharma" required autocomplete="name">
                </div>
                <span class="crm-field-error" id="crmWaNameError"></span>
              </div>

              <div class="crm-form-group">
                <label class="crm-form-label" for="crmWaPhone">WhatsApp Number <span class="crm-required">*</span></label>
                <div class="crm-input-wrapper">
                  <i class="fa-solid fa-phone crm-input-icon"></i>
                  <input type="tel" id="crmWaPhone" name="phoneNumber" class="crm-form-input" placeholder="10-digit mobile number" maxlength="10" inputmode="numeric" required autocomplete="tel">
                </div>
                <span class="crm-field-error" id="crmWaPhoneError"></span>
              </div>

              <div class="crm-form-group">
                <label class="crm-form-label" for="crmWaService">Product / System Required <span class="crm-required">*</span></label>
                <div class="crm-input-wrapper">
                  <i class="fa-solid fa-bolt crm-input-icon"></i>
                  <select id="crmWaService" name="service" class="crm-form-select" required>
                    <option value="">-- Select Required Product / Service --</option>
                    ${productOptions}
                  </select>
                </div>
                <span class="crm-field-error" id="crmWaServiceError"></span>
              </div>

              <div class="crm-form-group">
                <label class="crm-form-label" for="crmWaNotes">Specific Requirements (Optional)</label>
                <textarea id="crmWaNotes" name="notes" class="crm-form-textarea" placeholder="Load capacity (e.g. 10 kVA, 50 kVA), input voltage range, or site location..."></textarea>
              </div>

              <button type="submit" class="crm-btn-whatsapp-submit" id="crmWaSubmitBtn">
                <i class="fa-brands fa-whatsapp"></i> Continue to WhatsApp Chat
              </button>

              <div class="crm-modal-footer-note">
                <i class="fa-solid fa-shield-halved"></i> Fast response directly from plant engineers
              </div>
            </form>
          </div>
        </div>
      </div>
      `;

      document.body.insertAdjacentHTML('beforeend', modalHtml);

      // Bind events
      const backdrop = document.getElementById('crmWhatsAppModal');
      const closeBtn = document.getElementById('crmWaCloseBtn');
      const form = document.getElementById('crmWaForm');
      const nameInp = document.getElementById('crmWaName');
      const phoneInp = document.getElementById('crmWaPhone');
      const serviceSel = document.getElementById('crmWaService');
      const notesInp = document.getElementById('crmWaNotes');
      const alertBox = document.getElementById('crmWaAlert');
      const submitBtn = document.getElementById('crmWaSubmitBtn');

      closeBtn.addEventListener('click', () => this.closeWhatsAppModal());

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.closeWhatsAppModal();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.classList.contains('crm-active')) {
          this.closeWhatsAppModal();
        }
      });

      // Phone Input Enforcement
      phoneInp.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10);
        if (this.value.length === 10) {
          document.getElementById('crmWaPhoneError').textContent = '';
          this.classList.remove('crm-input-error');
        }
      });

      nameInp.addEventListener('input', function () {
        if (this.value.trim().length >= 2) {
          document.getElementById('crmWaNameError').textContent = '';
          this.classList.remove('crm-input-error');
        }
      });

      serviceSel.addEventListener('change', function () {
        if (this.value) {
          document.getElementById('crmWaServiceError').textContent = '';
          this.classList.remove('crm-input-error');
        }
      });

      // Form Submission
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        let isValid = true;

        const name = nameInp.value.trim();
        const phone = phoneInp.value.replace(/[^0-9]/g, '');
        const service = serviceSel.value.trim();
        const notes = notesInp.value.trim();

        // Validation
        if (!name || name.length < 2) {
          document.getElementById('crmWaNameError').textContent = 'Please enter your full name (minimum 2 characters).';
          nameInp.classList.add('crm-input-error');
          if (isValid) nameInp.focus();
          isValid = false;
        } else {
          document.getElementById('crmWaNameError').textContent = '';
          nameInp.classList.remove('crm-input-error');
        }

        if (!phone || phone.length !== 10) {
          document.getElementById('crmWaPhoneError').textContent = 'Please enter a valid 10-digit mobile number.';
          phoneInp.classList.add('crm-input-error');
          if (isValid) phoneInp.focus();
          isValid = false;
        } else {
          document.getElementById('crmWaPhoneError').textContent = '';
          phoneInp.classList.remove('crm-input-error');
        }

        if (!service) {
          document.getElementById('crmWaServiceError').textContent = 'Please select a product or service.';
          serviceSel.classList.add('crm-input-error');
          if (isValid) serviceSel.focus();
          isValid = false;
        } else {
          document.getElementById('crmWaServiceError').textContent = '';
          serviceSel.classList.remove('crm-input-error');
        }

        if (!isValid) return;

        // Validated -> Proceed to submit to MindAxis CRM
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner"></i> Connecting to WhatsApp...';

        const waMessageText = `*New Inquiry - Unique Power Solution*\n\n` +
          `*Name:* ${name}\n` +
          `*Phone:* ${phone}\n` +
          `*Requirement:* ${service}\n` +
          (notes ? `*Notes:* ${notes}\n` : '') +
          `*Source:* Website`;

        const waUrl = MindAxisCRM.buildWhatsAppUrl({
          phone: config.business.whatsappNumber,
          message: waMessageText
        });

        try {
          const apiResult = await MindAxisCRM.sendWhatsAppEnquiry({
            name: name,
            phoneNumber: phone,
            service: service + (notes ? ` | Notes: ${notes}` : '')
          });

          if (!apiResult.success) {
            console.warn('[MindAxis CRM] WhatsApp enquiry API warning:', apiResult.error);
          }
        } catch (err) {
          console.warn('[MindAxis CRM] Submission error:', err);
        } finally {
          // Open WhatsApp in a new tab or window
          window.open(waUrl, '_blank');

          // Reset button and close modal
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-brands fa-whatsapp"></i> Continue to WhatsApp Chat';
            form.reset();
            MindAxisCRM.closeWhatsAppModal();
            MindAxisCRM.showToast('Connecting to WhatsApp', 'Thank you! Redirecting to our WhatsApp technical desk.', 'success');
          }, 600);
        }
      });
    }
  };

  // 7. Site-wide Auto Event Delegation (Interactions & WhatsApp Links)
  function initGlobalListeners() {
    if (typeof document === 'undefined') return;

    // Attach click listener for phone numbers, email links, and WhatsApp triggers
    document.addEventListener('click', function (e) {
      // 1. Phone clicks
      const telLink = e.target.closest('a[href^="tel:"]');
      if (telLink) {
        MindAxisCRM.trackInteraction(config.interactionTypes.call);
        return;
      }

      // 2. Email clicks
      const emailLink = e.target.closest('a[href^="mailto:"], a[href*="mail.google.com"]');
      if (emailLink) {
        MindAxisCRM.trackInteraction(config.interactionTypes.email);
        return;
      }

      // 3. WhatsApp Triggers (Intercept to open CRM modal)
      const waTrigger = e.target.closest(
        '#waFloatBtn, .float-wa, .ds-wa, a[href*="wa.me"], a[href*="whatsapp.com"], .btn-wa-quote, .btn-conf-wa'
      );
      if (waTrigger) {
        // If it's already the confirmation button on success screen, let it open WhatsApp directly
        if (waTrigger.id === 'succWaBtn') {
          MindAxisCRM.trackInteraction(config.interactionTypes.whatsapp);
          return;
        }

        e.preventDefault();
        e.stopPropagation();

        // Detect if button has product context
        let defaultService = waTrigger.getAttribute('data-service') || '';
        if (!defaultService) {
          const card = waTrigger.closest('.product-card, .service-card, .product-item, .prod-detail-box');
          if (card) {
            const heading = card.querySelector('h1, h2, h3, h4, .prod-title');
            if (heading) defaultService = heading.textContent.trim();
          }
        }

        MindAxisCRM.openWhatsAppModal({ defaultService });
      }
    }, true);
  }

  // Initialize on DOM ready
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        MindAxisCRM.initWhatsAppModalDOM();
        initGlobalListeners();
      });
    } else {
      MindAxisCRM.initWhatsAppModalDOM();
      initGlobalListeners();
    }
  }

  // Expose globally
  window.MindAxisCRM = MindAxisCRM;
})();
