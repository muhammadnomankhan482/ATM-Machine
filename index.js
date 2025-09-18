function inserted() {
    var pinContainer = document.getElementById("pinContainer");
    pinContainer.style.display = "Inline-block";
    var headingContainer = document.getElementById("headingContainer");
    headingContainer.style.display = "none";
}

var passward = 12345;
function pinSubmit() {
    var pinElement = document.getElementById("pinCheck");
    if (pinElement.value == passward) {
        var userContainer = document.getElementById("userContainer");
        userContainer.style.display = "inline-block";
        var pinContainer = document.getElementById("pinContainer");
        pinContainer.style.display = "none";
        var heading = document.getElementById("heading");
        heading.style.display = "none";
        var insertedButton = document.getElementById("inserted");
        insertedButton.style.display = "none";
    } else if (pinElement.value === "") {
        Swal.fire({
            title: `Please Enter Your Pin!`,
            width: 600,
            padding: "3em",
            color: "#716add",
            background: "#fff url(/images/trees.png)",
            backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `
        });
    } else if (pinElement.value !== passward) {
        Swal.fire({
            title: `Please Enter a Valid Pin!`,
            width: 600,
            padding: "3em",
            color: "#716add",
            background: "#fff url(/images/trees.png)",
            backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `
        });
    }
}

var userBalance = 50000;
function withdrawAmount() {
    var withdraw = document.getElementById("withdrawAmountContainer");
    withdraw.style.display = "inline-block";
    var mainContainer = document.getElementById("mainContainer");
    mainContainer.style.display = "none";
}
function withdraw() {
    var withdrawInput = document.getElementById("withdrawInput");
    if (withdrawInput.value === "") {
        Swal.fire({
            title: `Please Enter Withdraw Amount!`,
            width: 600,
            padding: "3em",
            color: "#716add",
            background: "#fff url(/images/trees.png)",
            backdrop: `
        rgba(0,0,123,0.4)
        url("/images/nyan-cat.gif")
        left top
        no-repeat
      `
        });
        return;
    }
    var total = parseInt(withdrawInput.value);
    userBalance -= total;
    Swal.fire({
        title: `Withdraw Succesfull \nYou'r remaining amount is ${userBalance}`,
        width: 600,
        padding: "3em",
        color: "#716add",
        background: "#fff url(/images/trees.png)",
        backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `
    });
    withdrawInput.value = ""
}
function depositAmount() {
    var depositAmountContainer = document.getElementById("depositAmountContainer");
    depositAmountContainer.style.display = "inline-block";
    var mainContainer = document.getElementById("mainContainer");
    mainContainer.style.display = "none";
}

function deposit() {
    var depositInput = document.getElementById("depositInput");
    if (depositInput.value === "") {
        Swal.fire({
            title: `Please Enter Deposit Amount!`,
            width: 600,
            padding: "3em",
            color: "#716add",
            background: "#fff url(/images/trees.png)",
            backdrop: `
        rgba(0,0,123,0.4)
        url("/images/nyan-cat.gif")
        left top
        no-repeat
      `
        });
        return;
    }
    var total2 = parseInt(depositInput.value);
    userBalance += total2;
    Swal.fire({
        title: `Deposit Succesfull \nYou'r new balance is ${userBalance}`,
        width: 600,
        padding: "3em",
        color: "#716add",
        background: "#fff url(/images/trees.png)",
        backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `
    });
    depositInput.value = ""
}

function balanceInquery() {
    Swal.fire({
        title: `Your balance is ${userBalance}`,
        width: 600,
        padding: "3em",
        color: "#716add",
        background: "#fff url(/images/trees.png)",
        backdrop: `
    rgba(0,0,123,0.4)
    url("/images/nyan-cat.gif")
    left top
    no-repeat
  `
    });
}

function backToMenu() {
    var userContainer = document.getElementById("userContainer");
    var withdrawContainer = document.getElementById("withdrawAmountContainer");
    var depositContainer = document.getElementById("depositAmountContainer");
    var mainContainer = document.getElementById("mainContainer");

    userContainer.style.display = "inline-block";
    withdrawContainer.style.display = "none";
    depositContainer.style.display = "none";
    mainContainer.style.display = "block";
}

function backToHeadingContainer() {
    var inputUpdate = document.getElementById("pinCheck");
    inputUpdate.value = "";
    var headingContainer = document.getElementById("headingContainer");
    var pinContainer = document.getElementById("pinContainer");
    var userContainer = document.getElementById("userContainer");
    var withdrawContainer = document.getElementById("withdrawAmountContainer");
    var depositContainer = document.getElementById("depositAmountContainer");
    var mainContainer = document.getElementById("mainContainer");

    pinContainer.style.display = "none";
    headingContainer.style.display = "inline-block";
    userContainer.style.display = "none";
    withdrawContainer.style.display = "none";
    depositContainer.style.display = "none";
    mainContainer.style.display = "block";
    var heading = document.getElementById("heading");
    heading.style.display = "block";
    var insertedButton = document.getElementById("inserted");
    insertedButton.style.display = "block";
}
