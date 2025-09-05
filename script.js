let messages = [
  "Studying helps me learn and grow every day.",
  "Playing games relaxes me and brings fun into my life.",
  "Going somewhere with friends creates memories I’ll always treasure.",
  "Listening to music gives me peace and inspiration.",
  "Spending time alone helps me recharge and reflect."
];

let index = 0;

document.getElementById("changeTextBtn").onclick = function() {
  document.getElementById("text").textContent = messages[index];
  index = (index + 1) % messages.length;
};

document.getElementById("addItemBtn").onclick = function() {
  let hobby = prompt("Enter a new hobby:");
  if (hobby && hobby.trim() !== "") {
    let li = document.createElement("li");
    li.textContent = hobby;
    document.getElementById("myList").appendChild(li);
  }
};

document.getElementById("removeItemBtn").onclick = function() {
  let list = document.getElementById("myList");
  if (list.lastChild) {
    list.removeChild(list.lastChild);
  }
};
