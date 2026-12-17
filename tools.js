function check() {
    var message = document.getElementById("msg").value.trim().toLowerCase();
    var result = document.getElementById("result");
    result.style.display = "block";

    if (message.length === 0) {
        result.innerHTML = "Please paste a message first.";
        return;
    }

    var asksToSendAndClaim = message.includes("send") && message.includes("claim");
    var promisesDoubleCrypto = message.includes("crypto") && message.includes("double");
    var highRisk = message.includes("won") ||
        message.includes("double") ||
        asksToSendAndClaim ||
        promisesDoubleCrypto ||
        message.includes("urgent");

    if (highRisk) {
        result.innerHTML = '<b style="color:red">HIGH RISK - Looks like SCAM!</b><br>Do not send money. Do not click the link. Report it.';
    } else if (message.length < 10) {
        result.innerHTML = "Please paste a complete message to check.";
    } else {
        result.innerHTML = '<b style="color:green">Looks fairly SAFE, but still be careful.</b><br>Always verify before sending money.';
    }
}