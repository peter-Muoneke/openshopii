
function toggleMenu(){
var links = document.getElementById("navLinks");
links.classList.toggle("show");
}
var isPidgin = false;
function togglePidgin(){
isPidgin = !isPidgin;
if(isPidgin){
document.getElementById("heroTitle").innerHTML = "For SafeBiz, we go do everything to protect you and your business from cyberattack and bullying.";
document.getElementById("heroText").innerHTML = "We no just dey talk business. We dey protect you from scam, we dey help you start business, and we dey do physical lecture to empower you.";
document.getElementById("heroBtn").innerHTML = "Check If Na Scam Now To Be Safe";
}else{
document.getElementById("heroTitle").innerHTML = "At SafeBiz, we do everything we can to keep you and your business safe from cyberattacks and bullying.";
document.getElementById("heroText").innerHTML = "We do not just talk about business. We protect you from scams, we help you start a business, and we organize physical lectures for empowerment.";
document.getElementById("heroBtn").innerHTML = "Check If It Is a Scam Now To Be Safe";
}
}
function showScamChecker(){document.getElementById("scamBox").style.display="block";document.getElementById("scamBox").scrollIntoView({behavior:"smooth"});}
function checkScam(){
var msg=document.getElementById("scamMsg").value.toLowerCase();
if(msg.includes("won")||msg.includes("win")||msg.includes("click link")||msg.includes("bvn")||msg.includes("blocked")||msg.includes("otp")||msg.includes("urgent")||msg.includes("prize")){
document.getElementById("scamResult").innerHTML="WARNING! This message looks like a SCAM. Do not click the link, and do not share your OTP or bank code. Delete it!";
}else{
document.getElementById("scamResult").innerHTML="This message looks safe for now, but still be careful. If they ask for money or a code, do not send it.";
}
}
function reportScam(){
var num=document.getElementById("scamNumber").value;
var what=document.getElementById("scamWhat").value;
document.getElementById("reportResult").innerHTML="Thank you! We have added the number "+num+" to our community warning list. Others will see it and will not fall for it.";
if(num){document.getElementById("scamList").innerHTML += "<div class='alert'><b>Reported:</b> "+num+" - "+what+"</div>";}
}
function goToReportScam(){
var box=document.getElementById("reportScamBox");
if(box){box.scrollIntoView({behavior:"smooth"});}
var input=document.getElementById("scamNumber");
if(input){input.focus();}
}
function applyHelp(){
var name=document.getElementById("youthName").value;
var skill=document.getElementById("youthSkill").value;
document.getElementById("applyResult").innerHTML="Thank you "+name+"! Your application for "+skill+" has been received. Our team will call you to talk about your startup capital.";
}
function confirmBooking(){
var name=document.getElementById("fullName").value;
var seats=document.getElementById("seats").value;
var type=document.getElementById("seatType").value;
document.getElementById("bookingResult").innerHTML="Thank you "+name+"! You booked "+seats+" seat(s) - "+type+" seat. We will call you to confirm.";
}
function showContact(){
document.getElementById("contactResult").innerHTML="Head Office: +234 800 111 0001 | Bookings: +234 800 222 0002 | Support: +234 800 333 0003";
alert("SafeBiz Offices: 0800-111-0001, 0800-222-0002, 0800-333-0003");
}
function volunteer(){
var name=document.getElementById("volName").value;
document.getElementById("volResult").innerHTML="Thank you "+name+"! Welcome to SafeBiz Volunteers. We will contact you soon.";
}
function donate(){
var amt=document.getElementById("donateAmount").value;
document.getElementById("donateResult").innerHTML="Thank you! You selected "+amt+" to empower a youth. Our team will send you payment details.";
}
function applyPartnership(){
var name=document.getElementById("partnerName").value;
var org=document.getElementById("partnerOrg").value;
var type=document.getElementById("partnerType").value;
if(name === "" || org === ""){
document.getElementById("partnerResult").innerHTML="Please fill your name and organization name.";
return;
}
document.getElementById("partnerResult").innerHTML="Thank you "+name+" from "+org+"! Your application for "+type+" has been received. Our SafeBiz team will call you within 48 hours to discuss the partnership.";
}
function updatePrice(){
var type = document.getElementById("seatType").value;
var seats = document.getElementById("seats").value || 1;
var price = 0;
if(type === "VIP") price = 5000;
if(type === "Private Lounge") price = 10000;
if(type === "Common") price = 2000;
if(type === "Regular") price = 0;
var total = price * seats;
if(total === 0){
document.getElementById("priceDisplay").innerHTML = "<b>Total to Pay: FREE</b>";
}else{
document.getElementById("priceDisplay").innerHTML = "<b>Total to Pay: " + total + " Naira</b>";
}
}
function payNow(){
var name = document.getElementById("fullName").value;
var method = document.getElementById("payMethod").value;
var type = document.getElementById("seatType").value;
if(name === ""){
document.getElementById("payResult").innerHTML = "Please enter your full name first.";
return;
}
if(method === "Bank Transfer"){
document.getElementById("bankDetails").style.display = "block";
document.getElementById("payResult").innerHTML = "Thank you "+name+"! Transfer for your "+type+" seat. Send receipt to our WhatsApp +234 800 111 0001.";
}else if(method === "Paystack"){
document.getElementById("payResult").innerHTML = "Thank you "+name+"! You chose Paystack. Our team will send you a secure payment link to your phone / email.";
}else{
document.getElementById("payResult").innerHTML = "Thank you "+name+"! You chose Pay On Arrival. Come early with your payment for your "+type+" seat.";
}
}
