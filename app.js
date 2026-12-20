// Optional Supabase connection. Keep service-role keys and payment secrets off the browser.
const SUPABASE_URL = ""; // Add your Supabase project URL after creating the project.
const SUPABASE_ANON_KEY = ""; // Add the public anon key only; never add a service-role key.
const supabaseReady = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase);
const db = supabaseReady ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const $ = id => document.getElementById(id);
let selectedRole = 'student';
$('year').textContent = new Date().getFullYear();
function toast(message){const el=$('toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3200)}
function openModal(id){$(id).classList.add('open');$(id).setAttribute('aria-hidden','false')}
function closeModals(){document.querySelectorAll('.modal-backdrop').forEach(m=>{m.classList.remove('open');m.setAttribute('aria-hidden','true')})}
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',closeModals));
document.querySelectorAll('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModals()}));
['joinBtn','heroJoin','mentorJoin','bottomJoin','teacherRequest'].forEach(id=>$(id)?.addEventListener('click',()=>openModal('authModal')));
$('loginBtn').addEventListener('click',()=>openModal('authModal'));
$('adminLink').addEventListener('click',()=>openModal('adminModal'));
$('menuToggle').addEventListener('click',()=>$('mainNav').classList.toggle('open'));
document.querySelectorAll('[data-role]').forEach(b=>b.addEventListener('click',()=>{selectedRole=b.dataset.role;document.querySelectorAll('[data-role]').forEach(x=>x.classList.toggle('selected',x===b))}));
$('sendOtp').addEventListener('click',async()=>{const phone=$('phoneInput').value.replace(/\D/g,'');if(!/^\d{10}$/.test(phone))return $('authMessage').textContent='Enter a valid 10-digit Indian mobile number.';if(!db)return $('authMessage').textContent='OTP login is not activated yet. The owner must configure Supabase and an SMS provider first.';$('authMessage').textContent='Sending OTP…';try{const {error}=await db.auth.signInWithOtp({phone:'+91'+phone,options:{data:{role:selectedRole,education:$('educationInput').value.trim()}}});if(error)throw error;$('authStepOne').hidden=true;$('authStepTwo').hidden=false;$('authMessage').textContent='OTP sent. Check your phone.'}catch(e){$('authMessage').textContent=e.message}});
$('verifyOtp').addEventListener('click',async()=>{if(!db)return;$('authMessage').textContent='Verifying…';try{const {error}=await db.auth.verifyOtp({phone:'+91'+$('phoneInput').value.replace(/\D/g,''),token:$('otpInput').value.trim(),type:'sms'});if(error)throw error;$('authMessage').textContent='You are signed in.';toast('Welcome to Aadil Gulzar Learning Hub!')}catch(e){$('authMessage').textContent=e.message}});
$('backToPhone').addEventListener('click',()=>{$('authStepOne').hidden=false;$('authStepTwo').hidden=true});
$('adminLogin').addEventListener('click',async()=>{if(!db)return $('adminMessage').textContent='Admin login is not activated. Configure Supabase first.';const email=$('adminEmail').value.trim(),password=$('adminPassword').value;if(!email||!password)return $('adminMessage').textContent='Enter your admin email and password.';try{const {data,error}=await db.auth.signInWithPassword({email,password});if(error)throw error;const {data:profile,error:roleError}=await db.from('profiles').select('role').eq('id',data.user.id).single();if(roleError||profile?.role!=='admin'){await db.auth.signOut();throw new Error('This account is not authorised as an administrator.')}$('adminMessage').textContent='Admin authenticated. Dashboard module must be enabled next.'}catch(e){$('adminMessage').textContent=e.message}});
document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>toast(b.dataset.demo)));
const search=$('courseSearch'),filter=$('categoryFilter');function filterCourses(){document.querySelectorAll('.course-card').forEach(card=>{const txt=card.innerText.toLowerCase();card.hidden=!(txt.includes(search.value.toLowerCase())&&(!filter.value||txt.includes(filter.value.toLowerCase())))})}search.addEventListener('input',filterCourses);filter.addEventListener('change',filterCourses);
