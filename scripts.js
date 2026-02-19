
document.addEventListener('DOMContentLoaded', function () {
  
  try {
    var links = document.querySelectorAll('.nav-list a');
    links.forEach(function (a) {
      try {
        var url = new URL(a.href);
        if (url.pathname === location.pathname) a.classList.add('active');
      } catch (e) { }
    });
  } catch (e) { }

  
  var jsButton = document.getElementById('jsButton');
  if (jsButton) {
    jsButton.addEventListener('click', function () {
      var demo = document.getElementById('demo');
      if (demo) demo.textContent = 'Hello JavaScript!';
    });
  }

  
  var form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('#name') || { value: '' }).value.trim();
      var email = (form.querySelector('#email') || { value: '' }).value.trim();
      var message = (form.querySelector('#message') || { value: '' }).value.trim();
      if (!name || !email || !message) {
        showFormMessage(form, 'Please complete all fields.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormMessage(form, 'Please enter a valid email address.', 'error');
        return;
      }
      
      var to = 'Hans.eder@uris.edu.ph';
      var subject = 'Message from ' + name;
      var body = 'From: ' + name + ' (' + email + ')\n\n' + message;
      
      showFormMessage(form, 'Opening your email client to send the message...', 'success');
      
      window.location.href = 'mailto:' + encodeURIComponent(to) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      form.reset();
    });
  }

  function showFormMessage(form, text, kind) {
    var el = form.querySelector('.form-msg');
    if (!el) {
      el = document.createElement('div');
      el.className = 'form-msg';
      form.insertBefore(el, form.querySelector('.form-actions'));
    }
    el.textContent = text;
    el.classList.toggle('ok', kind === 'success');
    el.classList.toggle('error', kind === 'error');
    
    setTimeout(function () { if (el) el.remove(); }, 5000);
  }
});
