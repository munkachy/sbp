// Faculty and staff directory for the school website (SPRX CMS). The CMS page holds only
//   <div class="sbp" id="sbp-faculty"><p>Loading the faculty directory… If it doesn’t appear, call 256-739-6682.</p></div>
//   <script src="https://munkachy.github.io/sbp/embed/faculty.js" defer></script>
// and this file draws it: the arched photo cards and the profile panel that slides in from the right, both made to look
// like the CMS's own staff directory, which this replaces.
//
// TO CHANGE SOMEONE: edit their line below, commit, push (live within about 10 minutes). The order shown is the order
// here: alphabetical by last name. role: the card shows the first, the profile shows them all. bio: one string per paragraph.
// PHOTOS: ../images/faculty/SLUG.jpg (profile) and SLUG-s.jpg (card), made by ../tools/faculty.py from a folder of
// photos. The card shows the top of the photo as a square; to move it, add "pos": "50% 50%" (across, down).
// A person without a photo gets a plain navy card.
(function () {
  var FACULTY = /* FACULTY */ [
    {"slug": "felicia-brewer", "title": "Ms.", "name": "Felicia Brewer", "first": "Felicia", "last": "Brewer", "role": ["High School Receptionist"], "email": "fbrewer@stbernardprep.com", "bio": []},
    {"slug": "connie-briehn", "title": "Mrs.", "name": "Connie Briehn", "first": "Connie", "last": "Briehn", "role": ["Science"], "email": "cbriehn@stbernardprep.com", "bio": ["Mrs. Briehn has 25+ years as an educator. She was a biology instructor at Wallace State Community College before coming to St. Bernard in August 2023."]},
    {"slug": "david-caples", "title": "Mr.", "name": "David Caples", "first": "David", "last": "Caples", "role": ["Physical Plant"], "email": "dcaples@stbernardabbey.com", "bio": []},
    {"slug": "ashleigh-crumbley", "title": "Mrs.", "name": "Ashleigh Crumbley", "first": "Ashleigh", "last": "Crumbley", "role": ["Accounting Assistant"], "email": "acrumbley@stbernardprep.com", "bio": ["Mrs. Crumbley has been with St. Bernard Prep since 2024."]},
    {"slug": "kenny-culpepper", "title": "", "name": "Kenny Culpepper", "first": "Kenny", "last": "Culpepper", "role": ["Campus Security Officer"], "email": "", "bio": []},
    {"slug": "judy-derrick", "title": "Mrs.", "name": "Judy Derrick", "first": "Judy", "last": "Derrick", "role": ["Nurse"], "email": "jderrick@stbernardprep.com", "bio": []},
    {"slug": "mark-devito", "title": "", "name": "Mark DeVito", "first": "Mark", "last": "DeVito", "role": ["Cyber Security"], "email": "mdevito@stbernardprep.com", "bio": []},
    {"slug": "elicia-fallin", "title": "Mrs.", "name": "Elicia Fallin", "first": "Elicia", "last": "Fallin", "role": ["Administrative Assistant"], "email": "efallin@stbernardprep.com", "bio": ["Ms. Fallin has been a part of the St. Bernard family since 2016."]},
    {"slug": "jonathan-farley", "title": "Mr.", "name": "Jonathan Farley", "first": "Jonathan", "last": "Farley", "role": ["Music / Publications"], "email": "jfarley@stbernardprep.com", "bio": []},
    {"slug": "cassie-floyd", "title": "Mrs.", "name": "Cassie Floyd", "first": "Cassie", "last": "Floyd", "role": ["Science"], "email": "cfloyd@stbernardprep.com", "bio": ["Mrs. Floyd teaches science in the middle school."]},
    {"slug": "brandy-gibbs", "title": "Mrs.", "name": "Brandy Gibbs", "first": "Brandy", "last": "Gibbs", "role": ["Administrative Assistant", "Development"], "email": "bgibbs@stbernardprep.com", "bio": ["Mrs. Gibbs serves as Administrative Assistant to Fr. Paschal, the Director of Development. She joined St. Bernard Prep in August of 2024, after serving six years at Sacred Heart School in Cullman."]},
    {"slug": "regina-gongre", "title": "Ms.", "name": "Regina Gongre", "first": "Regina", "last": "Gongre", "role": ["Administrative Assistant"], "email": "rgongre@stbernardprep.com", "bio": []},
    {"slug": "james-griffin", "title": "Mr.", "name": "James Griffin", "first": "James", "last": "Griffin", "role": ["History / Social Sciences"], "email": "jgriffin@stbernardprep.com", "bio": ["Mr. Griffin teaches history and social sciences. He has been on the Saint Bernard Prep faculty since 2018."]},
    {"slug": "ashley-hasenbein", "title": "Mrs.", "name": "Ashley Hasenbein", "first": "Ashley", "last": "Hasenbein", "role": ["English"], "email": "", "bio": ["Ashley Hasenbein is a dedicated educator with a Bachelor’s degree in English and a Master’s degree in Education from the University of Montevallo (2016), bringing nine years of high school teaching experience across Jemison, Falkville, St. Bernard Preparatory, and Cullman High Schools. She has taught 9th-12th grade standard and honors English, AP Language and Composition, AP Literature and Composition, Creative Writing, Journalism, and Public Speaking, integrating innovative tools like Kahoot, Nearpod, and Google Classroom to foster engaging learning environments. Beyond the classroom, Mrs. Hasenbein has served as a National Beta Club and National Honor Society sponsor, coached tennis, supported the dance line, and worked as a special needs counselor. She was selected for the 2022 Morgan County English textbook committee and certified in Dual Enrollment, A+ Curriculum, EdPuzzle, and Bloom."]},
    {"slug": "annabelle-howze", "title": "", "name": "Annabelle Howze", "first": "Annabelle", "last": "Howze", "role": ["Marketing Director"], "email": "ahowze@stbernardprep.com", "bio": []},
    {"slug": "damien-jackson", "title": "", "name": "Damien Jackson, O.S.B.", "first": "Damien", "last": "Jackson", "role": ["Latin"], "email": "brdamien@stbernardprep.com", "bio": []},
    {"slug": "billy-james", "title": "", "name": "Billy James", "first": "Billy", "last": "James", "role": ["Campus Security Officer"], "email": "", "bio": []},
    {"slug": "thomas-jones", "title": "", "name": "Thomas Jones, O.S.B.", "first": "Thomas", "last": "Jones", "role": ["Librarian"], "email": "brthomas@stbernardprep.com", "bio": ["Br. Thomas has worked in the school since taking monastic vows in August 2011. He has served as librarian since August of 2013."]},
    {"slug": "christopher-layug", "title": "Mr.", "name": "Christopher Layug", "first": "Christopher", "last": "Layug", "role": ["Boys’ Dorm Director"], "email": "clayug@stbernardprep.com", "bio": ["Mr. Layug has been with St. Bernard Prep since 2024."]},
    {"slug": "dominic-lee", "title": "Father", "name": "Dominic Lee, O.S.B.", "first": "Dominic", "last": "Lee", "role": ["Assistant Headmaster / Mathematics"], "email": "frdominic@stbernardabbey.com", "bio": ["Fr. Dominic has served as Assistant Headmaster since the Fall 2025 semester. In that role he oversees student discipline as Chair of the Discipline Committee. Father Dominic professed vows as a monk of Saint Bernard in 2015, was ordained a priest in 2022, and has been teaching mathematics at Saint Bernard since 2023. He currently teaches Honors Geometry and Honors Algebra II."]},
    {"slug": "maria-lopez", "title": "Mrs.", "name": "Maria Lopez", "first": "Maria", "last": "Lopez", "role": ["Spanish"], "email": "mlopez@stbernardprep.com", "bio": ["Ms. López has been with St. Bernard Prep since 2023."]},
    {"slug": "craig-mann", "title": "Dr.", "name": "Craig Mann", "first": "Craig", "last": "Mann", "role": ["Theology / History / Music"], "email": "cmann@stbernardprep.com", "bio": ["Dr. Mann has taught at St. Bernard since 2019. He teaches 9th grade religion, World History, and instrumental music. He enjoys teaching history through hands-on artifacts."]},
    {"slug": "joel-martin", "title": "", "name": "Joel Martin, O.S.B.", "first": "Joel", "last": "Martin", "role": ["Interim Headmaster"], "email": "frjoel@stbernardprep.com", "bio": ["Fr. Joel entered St. Bernard Abbey in 1984. He has been in SBP teaching/administration since 1991."]},
    {"slug": "thomas-mayer", "title": "", "name": "Tom Mayer", "first": "Thomas Tom", "last": "Mayer", "role": ["Admissions Director"], "email": "tmayer@stbernardprep.com", "bio": []},
    {"slug": "cletus-meagher", "title": "Father", "name": "Cletus Meagher, O.S.B.", "first": "Cletus", "last": "Meagher", "role": ["Chaplain"], "email": "", "bio": ["Rt. Rev. Cletus Meagher, O.S.B., retired Abbot of St. Bernard Abbey, serves as chaplain. Abbot Cletus brings decades of spiritual leadership to the role. He provides pastoral care for students, faculty and staff, working closely with Sr. Therese and the monks of the Abbey."]},
    {"slug": "leah-messick", "title": "Mrs.", "name": "Leah Messick", "first": "Leah", "last": "Messick", "role": ["Administrative Assistant"], "email": "lmessick@stbernardprep.com", "bio": ["Mrs. Messick has been with St. Bernard Prep since April of 2016."]},
    {"slug": "mary-francis-monzon", "title": "", "name": "Mary Francis Monzon, L.I.H.M.", "first": "Mary Francis", "last": "Monzon", "role": ["Religion"], "email": "", "bio": []},
    {"slug": "augustine-munkachy", "title": "", "name": "Augustine Munkachy, O.S.B.", "first": "Augustine", "last": "Munkachy", "role": ["Assistant Development Director"], "email": "braugustine@stbernardabbey.com", "bio": []},
    {"slug": "phuong-nguyen", "title": "Mr.", "name": "Phuong Nguyen", "first": "Phuong", "last": "Nguyen", "role": ["Counselor"], "email": "pnguyen@stbernardprep.com", "bio": ["Mr. Nguyen has been with St. Bernard since 2022."]},
    {"slug": "ysabel-nguyen", "title": "Ms.", "name": "Ysabel Nguyen", "first": "Ysabel", "last": "Nguyen", "role": ["Girls’ Dorm Director"], "email": "ynguyen@stbernardprep.com", "bio": ["Ms. Nguyen has served as girls’ dorm director since 2024."]},
    {"slug": "paschal-pautler", "title": "Father", "name": "Paschal Pautler, O.S.B.", "first": "Paschal", "last": "Pautler", "role": ["President"], "email": "frpaschal@stbernardprep.com", "bio": []},
    {"slug": "stacey-price", "title": "Ms.", "name": "Stacey Price", "first": "Stacey", "last": "Price", "role": ["Business Manager"], "email": "sprice@stbernardprep.com", "bio": ["Mrs. Price has been with St. Bernard since 2010."]},
    {"slug": "raphael-ray", "title": "", "name": "Raphael Ray, O.S.B.", "first": "Raphael", "last": "Ray", "role": ["Civics / Physical Education"], "email": "brraphael@stbernardprep.com", "bio": []},
    {"slug": "michelle-rowe", "title": "Ms.", "name": "Michelle Rowe", "first": "Michelle", "last": "Rowe", "role": ["Nurse"], "email": "mrowe@stbernardprep.com", "bio": ["School nurse."]},
    {"slug": "brendan-seipel", "title": "Abbot", "name": "Brendan Seipel, O.S.B.", "first": "Brendan", "last": "Seipel", "role": ["Abbot of St. Bernard Abbey", "Chairman of the School Board"], "email": "", "bio": []},
    {"slug": "matthew-shaddrix", "title": "Mr.", "name": "Matthew Shaddrix", "first": "Matthew", "last": "Shaddrix", "role": ["Ethics / Law / Theatre"], "email": "mshaddrix@stbernardprep.com", "bio": ["Mr. Shaddrix has been with St. Bernard since 2020. He teaches various religion and theatre classes."]},
    {"slug": "brandon-smith", "title": "", "name": "Brandon Smith", "first": "Brandon", "last": "Smith", "role": ["Mathematics"], "email": "", "bio": []},
    {"slug": "guy-smith", "title": "Dr.", "name": "Guy Smith", "first": "Guy", "last": "Smith", "role": ["Science"], "email": "", "bio": ["Dr. Guy Smith is a retired Professor Emeritus of Aeronautical Science from Embry-Riddle Aeronautical University. His professional education included a bachelor’s in electrical engineering from Purdue University, a master’s in human development and management from Salve Regina University, and a doctorate in adult and higher education from Montana State University. He retired from the US Navy as a Naval Flight Officer, flying the S-3A Viking on 4 aircraft carriers on all 5 of the earth’s oceans. He was a lead engineer for McDonnell-Douglas, designing and flight testing the US Navy fighter aircraft, the F-18 Hornet. His second career was as a university professor, teaching Aeronautical Science at 5 major universities. He also spent 33 years as visiting team chair and committee chair with the Aviation Accreditation Board International (AABI), an organization that accredits collegiate aviation programs throughout the world. He retired for the third time in January 2024 as President of AABI."]},
    {"slug": "rachael-stover", "title": "Mrs.", "name": "Rachael Stover", "first": "Rachael", "last": "Stover", "role": ["Vice President"], "email": "rstover@stbernardprep.com", "bio": ["Mrs. Stover has been with St. Bernard since 2025."]},
    {"slug": "amber-watts", "title": "Mrs.", "name": "Amber Watts", "first": "Amber", "last": "Watts", "role": ["English / Art / Computers"], "email": "awatts@stbernardprep.com", "bio": ["Mrs. Watts teaches 7-9 English, Art and 8th grade computer class."]},
    {"slug": "kim-whaley", "title": "Mrs.", "name": "Kim Whaley", "first": "Kim", "last": "Whaley", "role": ["Mathematics"], "email": "kwhaley@stbernardprep.com", "bio": ["Mrs. Whaley has served as Dean of the Faculty since the Fall 2025 semester. In this role, she supports the headmaster and faculty in academic standards and curriculum implementation, serves on the Discipline Committee, and maintains her teaching responsibilities. She is a veteran educator and has taught mathematics at St. Bernard since 2014."]},
    {"slug": "jesslyn-williams", "title": "", "name": "Jesslyn Williams", "first": "Jesslyn", "last": "Williams", "role": ["Accounting Assistant"], "email": "jwilliams@stbernardprep.com", "bio": []},
    {"slug": "carrie-woods", "title": "Mrs.", "name": "Carrie Woods", "first": "Carrie", "last": "Woods", "role": ["Assistant to the Headmaster"], "email": "cwoods@stbernardprep.com", "bio": ["Mrs. Woods joined SBP in 2014."]}
  ];

  var me = document.currentScript;
  var base = me && me.src ? me.src.replace(/embed\/[^\/]*(\?.*)?$/, '') : 'https://munkachy.github.io/sbp/';
  var box = document.getElementById('sbp-faculty');
  if (!box || box.getAttribute('data-ready')) return;
  box.setAttribute('data-ready', '1');

  var G = '#sbp-faculty', P = '#sbp-faculty-profile';
  var SANS = 'interstate,"Helvetica Neue",Arial,sans-serif', DISP = 'gyst-variable,Georgia,serif';
  var CSS =
    // cards
    G + '{display:block;padding:15px 6px 45px}' +
    G + ' ul{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:start;list-style:none;margin:0!important;padding:0!important}' +
    G + ' li{margin:0;padding:0;min-width:0}' + G + ' li::before,' + G + ' li::after{display:none}' +
    G + ' a.f-card{display:block;position:relative;overflow:hidden;border:0;border-radius:50rem 50rem 0 0;box-shadow:0 3px 10px rgba(40,43,51,.15);background:#fdfcf8;color:#000;text-decoration:none;font:500 18px/21px ' + SANS + ';text-align:center;transform:translateZ(0)}' +
    G + ' a.f-card::before,' + G + ' a.f-card::after{display:none}' +
    G + ' .f-pic{display:block;position:relative;overflow:hidden;aspect-ratio:1;background:#01253d}' +
    G + ' .f-pic img{display:block;position:absolute;inset:0;width:100%;height:100%;max-width:none;margin:0;border:0;border-radius:0;object-fit:cover;object-position:50% 0;transition:transform .3s ease-in-out}' +
    G + ' .f-pic::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(1,37,61,0) 60%,rgba(1,37,61,.5) 82%,rgba(1,37,61,.75))}' +
    G + ' .f-name{position:absolute;z-index:1;left:0;right:0;bottom:0;padding:15px 20px;color:#fafdff;font:400 clamp(1.25rem,.951813rem + 1.27226vw,1.5625rem)/1.08 ' + DISP + '}' +
    G + ' .f-role{display:block;padding:25px;transition:color .3s ease-in-out}' +
    G + ' .f-role svg{display:inline-block;width:8px;height:12px;margin-left:10px;vertical-align:0;transition:transform .3s ease-in-out}' +
    G + ' a.f-card:focus-visible{outline:3px solid #d8b95c;outline-offset:3px}' +
    '@media (hover:hover){' + G + ' a.f-card:hover img{transform:scale(1.08)}' + G + ' a.f-card:hover .f-role{color:#537889}' + G + ' a.f-card:hover svg{transform:translateX(5px)}}' +
    '@media (max-width:640px){' + G + ' ul{grid-template-columns:1fr}}' +
    // profile
    P + '{--x:clamp(3.625rem,4.4642857143vw + 2.7321428571rem,6.75rem);position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:hidden;color:#000;font:300 19px/1.5 ' + SANS + '}' +
    P + ' *{box-sizing:border-box}' +
    P + '::backdrop{background:rgba(1,37,61,.8);animation:sbpFadeIn .3s}' +
    P + ' .f-in{position:absolute;top:0;right:0;bottom:0;width:100%;max-width:737px;background:#fff;animation:sbpSlideIn .3s ease-in-out}' +
    P + '.f-out .f-in{transform:translateX(100%);transition:transform .25s ease-in-out}' +
    P + ' .f-bar{position:relative;z-index:2;height:50px;padding-left:80px;background:#a7c4d2;color:#53697a;font:700 20px/50px ' + SANS + ';letter-spacing:1.4px;text-transform:uppercase}' +
    P + ' button{position:absolute;margin:0;padding:0;border:0;border-radius:0;min-width:0;cursor:pointer;background:none}' +
    P + ' button svg{position:absolute;inset:0;margin:auto;transition:transform .3s}' +
    P + ' .f-x{z-index:3;left:calc(var(--x)/-2);top:calc(var(--x)/-5);width:var(--x);height:var(--x);background:#042e4a;transition:background-color .3s}' +
    P + ' .f-x svg{top:10px;width:34px;height:26px}' +
    P + ' .f-share{z-index:3;right:0;top:0;width:50px;height:50px;color:#01253d}' + P + ' .f-share svg{width:22px;height:22px}' +
    P + ' button:focus-visible{outline:3px solid #d8b95c;outline-offset:-4px}' +
    P + ' .f-said{position:absolute;right:56px;top:0;font:400 15px/50px ' + SANS + ';letter-spacing:0;text-transform:none;color:#01253d}' +
    P + ' .f-body{position:absolute;inset:50px 0 0;overflow-y:auto;padding:50px 30px 30px}' +
    P + ' .f-photo{float:right;display:block;width:40%;max-width:none;height:auto;margin:0 0 45px 30px;box-shadow:4px 4px 10px rgba(0,0,0,.25)}' +
    P + ' h2{margin:0 0 30px;padding:0;color:#01253d;font:400 clamp(2.1875rem,1.1875rem + 2.08333vw,3.0625rem)/1 ' + DISP + ';letter-spacing:0;text-transform:none;text-align:left}' +
    P + ' p{margin:0 0 30px;padding:0;color:#000;font:300 19px/28.5px ' + SANS + ';text-align:left}' +
    P + ' p.f-what{margin:0 0 10px;color:#01253d;font-size:20px;line-height:30px}' +
    P + ' p a{color:#000;font-weight:400;text-decoration:underline;text-underline-offset:4px;border:0;background:none;overflow-wrap:anywhere}' + P + ' p a::before,' + P + ' p a::after{display:none}' +
    P + ' p svg{width:19px;height:15px;margin-left:10px;vertical-align:-1px}' +
    '@media (hover:hover){' + P + ' .f-x:hover{background:#d8b95c}' + P + ' .f-x:hover svg{transform:rotate(90deg)}' + P + ' .f-share:hover{color:#fff}' + P + ' p a:hover{color:#537889}}' +
    '@media (max-width:800px){' + P + ' .f-x{left:0;top:0;width:61px;height:50px}' + P + ' .f-x svg{top:0;width:22px;height:17px}}' +
    '@media (max-width:767px){' + P + ' .f-body{padding:30px 20px 20px 40px}' + P + ' .f-photo{width:140px;margin:0 0 12px 20px;box-shadow:none}}' +
    '@keyframes sbpFadeIn{from{opacity:0}}@keyframes sbpSlideIn{from{transform:translateX(100%)}}' +
    '@media (prefers-reduced-motion:reduce){' + G + ' *,' + P + ' *,' + P + '::backdrop{animation:none!important;transition:none!important}}';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function address(p) { var u = new URL(location.href); u.search = ''; u.hash = ''; if (p) u.searchParams.set('staff', p.slug); return u.href; }
  function photo(p, small) { return base + 'images/faculty/' + p.slug + (small ? '-s' : '') + '.jpg'; }

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  box.innerHTML = '<ul>' + FACULTY.map(function (p, i) {
    return '<li><a class="f-card" href="' + esc(address(p)) + '" data-i="' + i + '" aria-haspopup="dialog"><span class="f-pic">' +
      '<img src="' + esc(photo(p, true)) + '" alt="" loading="lazy" decoding="async"' + (p.pos ? ' style="object-position:' + esc(p.pos) + '"' : '') + '>' +
      '<span class="f-name">' + esc(p.name) + '</span></span><span class="f-role">' + esc(p.role[0] || '') +
      '<svg viewBox="0 0 7 11" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M1 .8l4.6 4.7L1 10.2"/></svg></span></a></li>';
  }).join('') + '</ul>';

  // In the page's body, not in the box: the CMS's own rules for page text would otherwise restyle it.
  var dlg = document.createElement('dialog');
  dlg.id = P.slice(1);
  dlg.setAttribute('aria-labelledby', 'sbp-faculty-who');
  document.body.appendChild(dlg);
  var current, overflow;

  function noPhoto(e) { if (e.target.tagName === 'IMG') e.target.style.display = 'none'; }
  box.addEventListener('error', noPhoto, true);
  dlg.addEventListener('error', noPhoto, true);

  function open(p) {
    current = p;
    dlg.className = '';
    dlg.innerHTML = '<div class="f-in"><div class="f-bar">Profiles<span class="f-said" role="status"></span></div>' +
      '<button type="button" class="f-x" aria-label="Close"><svg viewBox="0 0 34 26" fill="none" stroke="#fcf9f0" stroke-width="1.3" aria-hidden="true"><path d="M1 1l32 24M33 1L1 25"/></svg></button>' +
      '<button type="button" class="f-share" aria-label="Share this profile"><svg viewBox="0 0 18.391 18.084" fill="currentColor" aria-hidden="true"><path d="M15.242 18.084a3.149 3.149 0 0 1-3.149-3.149 3.107 3.107 0 0 1 .039-.47l-6.7-3.282a3.149 3.149 0 1 1 .008-4.328l6.69-3.247a3.147 3.147 0 1 1 3.112 2.69 3.137 3.137 0 0 1-2.288-.99L6.261 8.554a2.866 2.866 0 0 1 0 .93l6.7 3.283a3.148 3.148 0 1 1 2.28 5.317z"/></svg></button>' +
      '<div class="f-body"><img class="f-photo" src="' + esc(photo(p)) + '" alt="' + esc(p.name) + '">' +
      '<h2 id="sbp-faculty-who">' + esc((p.title ? p.title + ' ' : '') + p.name) + '</h2><p class="f-what">' + esc(p.role.join(', ')) + '</p>' +
      p.bio.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
      (p.email ? '<p><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a><svg viewBox="0 0 19 15" fill="none" stroke="#000" stroke-width="1.6" aria-hidden="true"><rect x="1" y="1" width="17" height="13" rx="1.5"/><path d="M1.5 2.5l8 6 8-6"/></svg></p>' : '') +
      '</div></div>';
    if (!dlg.open) {
      overflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      dlg.showModal();
    }
  }
  function close() {
    if (dlg.className) return;
    dlg.className = 'f-out';
    setTimeout(function () { dlg.close(); }, 250);
  }
  dlg.addEventListener('close', function () { document.documentElement.style.overflow = overflow || ''; });
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.closest('.f-x')) return close();
    if (!e.target.closest('.f-share')) return;
    var url = address(current), said = dlg.querySelector('.f-said');
    if (navigator.share) navigator.share({ title: current.name, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { said.textContent = 'Link copied'; }, function () { prompt('Link to this profile:', url); });
    else prompt('Link to this profile:', url);
  });
  box.addEventListener('click', function (e) {
    var a = e.target.closest('a.f-card');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;   // let people open a profile in a new tab
    e.preventDefault();
    open(FACULTY[a.getAttribute('data-i')]);
  });

  // A shared link, ?staff=connie-briehn, opens that profile.
  var want = new URLSearchParams(location.search).get('staff');
  FACULTY.forEach(function (p) { if (p.slug === want) open(p); });
})();
