$(document).ready(function () {
const responses = [
"That’s a great question! Here’s how it works.",
"Sure — I can help you with that.",
"Here’s a clean solution for your problem.",
"Let me explain this step by step."
];
function currentTime() {
return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
function addMessage(text, sender) {
const message = `<div class="message ${sender}">${text}<div class="small
mt-1 opacity-75">${currentTime()}</div></div>`;
$('#messages').append(message);
scrollToBottom();
}
function scrollToBottom() {
const messages = $('#messages');
messages.scrollTop(messages[0].scrollHeight);
}
function sendMessage() {
const text = $('#messageInput').val().trim();
if (!text) return;
addMessage(text, 'user');
$('#messageInput').val('').css('height', 'auto');
$('#sendBtn').prop('disabled', true);
$('#welcomeScreen').hide();
$('#typingIndicator').show();
setTimeout(() => {
$('#typingIndicator').hide();
const reply = responses[Math.floor(Math.random() * responses.length)];
addMessage(reply, 'ai');
}, 1500);
}
$('#messageInput').on('input', function () {
$('#sendBtn').prop('disabled', !$(this).val().trim());
this.style.height = 'auto';
this.style.height = this.scrollHeight + 'px';
});
$('#messageInput').on('keydown', function (e) {
if (e.key === 'Enter' && !e.shiftKey) {
e.preventDefault();
sendMessage();
}
});
$('#sendBtn').on('click', sendMessage);
$('#menuBtn').on('click', function () {
$('#sidebar').toggleClass('show');
});
$('.suggestion-card').on('click', function () {
$('#messageInput').val($(this).text()).trigger('input');
});
});
