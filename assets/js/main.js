(function(){
	'use strict';

	// Header/Footer injection for all pages
	function renderHeader(){
	var header = document.getElementById('app-header');
	if(!header) return;
	header.innerHTML = ''+
		'<div class="header"><nav class="nav container" aria-label="Primary">'+
			'<a class="brand" href="/index.html">'+
				'<img class="brand__logo" src="/assets/img/logo.svg" alt="FosterQuest Logo" />'+
				'<span class="brand__name">FosterQuest</span>'+
			'</a>'+
			'<button class="mobile-menu-toggle" onclick="toggleMobileMenu()" aria-label="Toggle menu">'+
				'<span></span><span></span><span></span>'+
			'</button>'+
			'<div class="nav__links" role="menubar" id="navLinks">'+
				'<a role="menuitem" class="nav__link" href="/pages/dashboard.html">Dashboard</a>'+
				'<a role="menuitem" class="nav__link" href="/pages/subjects.html">Subjects</a>'+
				'<a role="menuitem" class="nav__link" href="/pages/lessons.html">Lessons</a>'+
				'<a role="menuitem" class="nav__link" href="/pages/games.html">Games</a>'+
				'<a role="menuitem" class="nav__link" href="/pages/achievements.html">Achievements</a>'+
				'<a role="menuitem" class="nav__link" href="/pages/social-skills.html">Social Skills</a>'+
				'<a role="menuitem" class="nav__link" href="/pages/analytics.html">Progress</a>'+
				'<a role="menuitem" class="nav__link" href="/pages/feedback.html">Feedback</a>'+
				'<a role="menuitem" class="nav__link" href="/pages/admin.html">Admin</a>'+
			'</div>'+
			'<div class="profile-dropdown">'+
				'<img class="profile-avatar" src="/assets/img/avatar-default.svg" alt="Profile" onclick="toggleDropdown()" />'+
				'<div class="dropdown-menu" id="profileDropdown">'+
					'<a href="/pages/profile.html" class="dropdown-item">'+
						'<img src="/assets/img/profile.svg" alt="Profile" width="16" height="16" />'+
						'Profile'+
					'</a>'+
					'<a href="/pages/settings.html" class="dropdown-item">'+
						'<img src="/assets/img/settings.svg" alt="Settings" width="16" height="16" />'+
						'Settings'+
					'</a>'+
					'<a href="/pages/login.html" class="dropdown-item">'+
						'<img src="/assets/img/logout.svg" alt="Logout" width="16" height="16" />'+
						'Logout'+
					'</a>'+
				'</div>'+
			'</div>'+
		'</nav></div>';
}

function renderFooter(){
	var footer = document.getElementById('app-footer');
	if(!footer) return;
	footer.innerHTML = ''+
		'<footer class="footer">'+
			'<div class="footer__content">'+
				'<div class="footer__section">'+
					'<h3>About FosterQuest</h3>'+
					'<p>An AI-powered learning platform designed to support neurodiverse students (LKG-5th standard) with personalized, engaging, and accessible educational content.</p>'+
				'</div>'+
				'<div class="footer__section">'+
					'<h3>Quick Links</h3>'+
					'<div class="footer__links">'+
						'<a href="/pages/lessons.html">Lessons</a>'+
						'<a href="/pages/games.html">Games</a>'+
						'<a href="/pages/feedback.html">Feedback</a>'+
						'<a href="/pages/privacy.html">Privacy Policy</a>'+
						'<a href="/pages/terms.html">Terms of Service</a>'+
					'</div>'+
				'</div>'+
				'<div class="footer__section">'+
					'<h3>Contact Us</h3>'+
					'<p>Email: support@fosterquest.com</p>'+
					'<p>Phone: +1 (555) 123-4567</p>'+
					'<p>Address: 123 Education St, Learning City, LC 12345</p>'+
					'<div class="footer__social">'+
						'<a href="#" aria-label="LinkedIn"><img src="/assets/img/linkedin.svg" alt="LinkedIn" width="20" height="20" /></a>'+
						'<a href="#" aria-label="YouTube"><img src="/assets/img/youtube.svg" alt="YouTube" width="20" height="20" /></a>'+
						'<a href="#" aria-label="Instagram"><img src="/assets/img/instagram.svg" alt="Instagram" width="20" height="20" /></a>'+
						'<a href="#" aria-label="Facebook"><img src="/assets/img/facebook.svg" alt="Facebook" width="20" height="20" /></a>'+
					'</div>'+
				'</div>'+
			'</div>'+
			'<div class="footer__bottom">'+
				'<p>&copy; 2024 FosterQuest. All rights reserved.</p>'+
			'</div>'+
		'</footer>';
}

function toggleDropdown(){
	var dropdown = document.getElementById('profileDropdown');
	if(dropdown) dropdown.classList.toggle('show');
}

function toggleMobileMenu(){
	var navLinks = document.getElementById('navLinks');
	var toggle = document.querySelector('.mobile-menu-toggle');
	if(navLinks && toggle) {
		navLinks.classList.toggle('show');
		toggle.classList.toggle('active');
	}
}
	function renderFooter(){
		var footer = document.getElementById('app-footer');
		if(!footer) return;
		var year = new Date().getFullYear();
		footer.innerHTML = '<div class="footer container">\u00A9 '+year+' FosterQuest • Learn with joy</div>';
	}

	// Breadcrumbs helper
	function setBreadcrumbs(crumbs){
		var el = document.getElementById('breadcrumbs');
		if(!el) return;
		el.innerHTML = crumbs.map(function(c, i){
			if(i === crumbs.length-1) return '<span aria-current="page">'+c.label+'</span>';
			return '<a href="'+c.href+'">'+c.label+'</a><span class="breadcrumbs__sep">/</span>';
		}).join('');
	}

	// Simple Router-like helpers
	function safeQuery(sel){ return document.querySelector(sel); }
	function on(selector, event, handler){ var el = safeQuery(selector); if(el){ el.addEventListener(event, handler); } }

	// Auth & Profile (localStorage mock)
	var LS_KEYS = {
		profile: 'fq_profile',
		session: 'fq_session'
	};

	function saveProfile(data){ localStorage.setItem(LS_KEYS.profile, JSON.stringify(data)); }
	function loadProfile(){ try { return JSON.parse(localStorage.getItem(LS_KEYS.profile)||'{}'); } catch(e){ return {}; } }
	function signIn(role, name){ localStorage.setItem(LS_KEYS.session, JSON.stringify({ role: role, name: name, time: Date.now() })); }
	function signOut(){ localStorage.removeItem(LS_KEYS.session); }
	function session(){ try { return JSON.parse(localStorage.getItem(LS_KEYS.session)||'null'); } catch(e){ return null; } }

	// Toast
	function showToast(message, icon){
		var t = document.createElement('div');
		t.className = 'toast fade-in';
		t.innerHTML = (icon?'<img class="toast__icon" src="/assets/img/'+icon+'" alt="" />':'') + '<span>'+message+'</span>';
		document.body.appendChild(t);
		setTimeout(function(){ t.remove(); }, 2500);
	}

	// Text-to-Speech (Web Speech API)
	var tts = (function(){
		var synth = window.speechSynthesis;
		var selectedVoice = null;
		var defaultRate = 0.95; // kid-friendly pace
		var defaultPitch = 1.05;
		function isSupported(){ return !!synth; }
		function loadVoices(){
			if(!isSupported()) return [];
			var voices = synth.getVoices();
			if(!selectedVoice && voices && voices.length){
				selectedVoice = voices.find(function(v){ return /en|US|UK/i.test(v.lang); }) || voices[0];
			}
			return voices;
		}
		if(isSupported()){
			loadVoices();
			synth.onvoiceschanged = loadVoices;
		}
		function speak(text, opts){
			if(!isSupported()){ showToast('Text-to-Speech not supported on this browser'); return; }
			if(!text){ return; }
			synth.cancel();
			var utter = new SpeechSynthesisUtterance(text);
			utter.rate = (opts && opts.rate) || defaultRate;
			utter.pitch = (opts && opts.pitch) || defaultPitch;
			if(selectedVoice) utter.voice = selectedVoice;
			synth.speak(utter);
		}
		function stop(){ if(isSupported()) synth.cancel(); }
		return { speak: speak, stop: stop, supported: isSupported };
	})();

	// Page initializers
	function initLoginPage(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Login', href:'#'}]);
		on('#login-form', 'submit', function(e){
			e.preventDefault();
			var role = safeQuery('#role').value;
			var name = safeQuery('#name').value || 'Explorer';
			var standard = safeQuery('#standard').value;
			var theme = safeQuery('#theme').value;
			var avatarInput = safeQuery('#avatar');
			var avatar = avatarInput && avatarInput.files && avatarInput.files[0] ? URL.createObjectURL(avatarInput.files[0]) : '/assets/img/avatar-default.svg';
			saveProfile({ name: name, role: role, standard: standard, theme: theme, avatar: avatar });
			signIn(role, name);
			showToast('Welcome, '+name+'!','star.svg');
			
			// Redirect based on role
			var redirectUrl = '/pages/dashboard.html';
			if(role === 'Parent') {
				redirectUrl = '/pages/parent-dashboard.html';
			} else if(role === 'Teacher') {
				redirectUrl = '/pages/teacher-dashboard.html';
			} else if(role === 'Admin') {
				redirectUrl = '/pages/admin.html';
			}
			
			window.location.href = redirectUrl;
		});
	}

	function initDashboard(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Dashboard', href:'#'}]);
		var p = loadProfile();
		var s = session();
		if(!s){ window.location.replace('/pages/login.html'); return; }
		var avatar = safeQuery('#profile-avatar');
		var nameEl = safeQuery('#profile-name');
		if(avatar) avatar.src = p.avatar || '/assets/img/avatar-default.svg';
		if(nameEl) nameEl.textContent = p.name || 'Explorer';
		// Progress circle example
		var pc = safeQuery('.progress-circle');
		if(pc){ var v = 0.65; pc.style.setProperty('--value', Math.round(v*360)+'deg'); pc.setAttribute('data-label', Math.round(v*100)+'%'); }
	}

	function initLessons(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Lessons', href:'#'}]);
		var p = loadProfile();
		var select = safeQuery('#filter-standard');
		if(select && p.standard){ select.value = p.standard; }
		function applyFilter(){
			var value = select ? select.value : 'all';
			document.querySelectorAll('[data-standard]').forEach(function(card){
				card.style.display = (value==='all' || card.getAttribute('data-standard')===value) ? '' : 'none';
			});
		}
		if(select){ select.addEventListener('change', applyFilter); }
		applyFilter();

		// Wire up Read Aloud buttons
		document.querySelectorAll('[data-tts-text], [data-tts-target]').forEach(function(btn){
			btn.addEventListener('click', function(){
				var text = btn.getAttribute('data-tts-text');
				var targetSel = btn.getAttribute('data-tts-target');
				if(!text && targetSel){ var el = document.querySelector(targetSel); if(el) text = el.textContent; }
				tts.speak(text || '');
			});
		});
	}

	function initGames(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Games', href:'#'}]);
	}

	function initAnalytics(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Analytics', href:'#'}]);
	}

	function initAdmin(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Admin', href:'#'}]);
	}

	function initSignup(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Sign Up', href:'#'}]);
	}

	function initForgotPassword(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Forgot Password', href:'#'}]);
	}

	function initFeedback(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Feedback', href:'#'}]);
	}

	function initParentDashboard(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Parent Dashboard', href:'#'}]);
	}

	function initTeacherDashboard(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Teacher Dashboard', href:'#'}]);
	}

	function initSubjects(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Subjects', href:'#'}]);
	}

	function initAchievements(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Achievements', href:'#'}]);
	}

	function initHomePage(){
		// No breadcrumbs needed for home page
	}

	function initSocialSkills(){
		setBreadcrumbs([{label:'Home', href:'/index.html'}, {label:'Social Skills', href:'#'}]);
	}

	// Page boot
	document.addEventListener('DOMContentLoaded', function(){
		renderHeader();
		renderFooter();
		var page = document.body.getAttribute('data-page');
		if(page==='home') initHomePage();
		if(page==='login') initLoginPage();
		if(page==='signup') initSignup();
		if(page==='forgot-password') initForgotPassword();
		if(page==='dashboard') initDashboard();
		if(page==='parent-dashboard') initParentDashboard();
		if(page==='teacher-dashboard') initTeacherDashboard();
		if(page==='subjects') initSubjects();
		if(page==='lessons') initLessons();
		if(page==='games') initGames();
		if(page==='analytics') initAnalytics();
		if(page==='admin') initAdmin();
		if(page==='feedback') initFeedback();
		if(page==='achievements') initAchievements();
		if(page==='social-skills') initSocialSkills();
	});
})();


