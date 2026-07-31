
    function switchPage(pageId) {
      document.querySelectorAll('.page-view').forEach(view => view.classList.remove('active'));
      document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));

      const page = document.getElementById(pageId) || document.getElementById('home');
      page.classList.add('active');

      const link = document.getElementById('nav-' + pageId);
      if(link) link.classList.add('active');

      document.getElementById('mobileDrawer').classList.remove('open');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleDrawer() {
      document.getElementById('mobileDrawer').classList.toggle('open');
    }

    function toggleFaq(el) {
      el.classList.toggle('active');
    }

    let calcState = { type: 'ac', size: 'small', seer: 'standard' };
    function setCalc(key, val, el) {
      calcState[key] = val;
      el.parentElement.querySelectorAll('.calc-pill').forEach(pill => pill.classList.remove('active'));
      el.classList.add('active');

      let price = 2499;
      if(calcState.type === 'furnace') price = 2199;
      if(calcState.type === 'heatpump') price = 2899;
      if(calcState.type === 'minisplit') price = 1699;

      if(calcState.size === 'medium') price *= 1.3;
      if(calcState.size === 'large') price *= 1.6;

      if(calcState.seer === 'high') price += 600;
      if(calcState.seer === 'ultra') price += 1200;

      document.getElementById('calcTotal').innerText = Math.round(price).toLocaleString();
    }

    function openBookingModal(serviceName = 'HVAC Service Dispatch') {
      document.getElementById('modalServiceType').value = serviceName;
      document.getElementById('bookingModal').classList.add('active');
    }

    function closeBookingModal() {
      document.getElementById('bookingModal').classList.remove('active');
    }

    function handleModalSubmit(e) {
      e.preventDefault();
      alert('Your HVAC technician dispatch request has been logged! A mobile unit is being assigned.');
      closeBookingModal();
    }

    function handleForm(e) {
      e.preventDefault();
      alert('Thank you! Your request has been logged by our HVAC service desk.');
    }