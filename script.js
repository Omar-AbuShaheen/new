class ChatApp {
    constructor() {
        this.messages = [];
        this.currentUser = '';

        this.usernameInput = document.getElementById('username');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.messagesContainer = document.getElementById('messagesContainer');

        this.init();
    }

    init() {
        this.loadFromStorage();
        this.setupEventListeners();
        this.renderMessages();

        if (this.currentUser) {
            this.usernameInput.value = this.currentUser;
        }
    }

    setupEventListeners() {
        this.sendButton.addEventListener('click', () => this.sendMessage());

        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        this.usernameInput.addEventListener('change', (e) => {
            this.currentUser = e.target.value.trim() || 'Anonymous';
            this.saveToStorage();
        });

        this.usernameInput.addEventListener('blur', (e) => {
            if (!e.target.value.trim()) {
                this.currentUser = 'Anonymous';
                e.target.value = 'Anonymous';
                this.saveToStorage();
            }
        });
    }

    sendMessage() {
        const messageText = this.messageInput.value.trim();

        if (!messageText) {
            return;
        }

        if (!this.currentUser) {
            this.currentUser = 'Anonymous';
            this.usernameInput.value = 'Anonymous';
        }

        const message = {
            id: Date.now(),
            user: this.currentUser,
            text: messageText,
            timestamp: new Date().toISOString(),
            isOwn: true
        };

        this.messages.push(message);
        this.saveToStorage();
        this.renderMessages();

        this.messageInput.value = '';
        this.messageInput.focus();
    }

    renderMessages() {
        if (this.messages.length === 0) {
            this.messagesContainer.innerHTML = `
                <div class="welcome-message">
                    Welcome to Simple Chat! Enter your name and start chatting.
                </div>
            `;
            return;
        }

        this.messagesContainer.innerHTML = this.messages
            .map(message => this.createMessageHTML(message))
            .join('');

        this.scrollToBottom();
    }

    createMessageHTML(message) {
        const time = this.formatTime(message.timestamp);
        const ownClass = message.isOwn ? 'own' : '';

        return `
            <div class="message ${ownClass}">
                <div class="message-header">
                    <span class="message-user">${this.escapeHtml(message.user)}</span>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-content">
                    ${this.escapeHtml(message.text)}
                </div>
            </div>
        `;
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const isToday = date.toDateString() === now.toDateString();

        const timeStr = date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });

        if (isToday) {
            return timeStr;
        }

        return `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ${timeStr}`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    saveToStorage() {
        try {
            localStorage.setItem('chatMessages', JSON.stringify(this.messages));
            localStorage.setItem('chatUser', this.currentUser);
        } catch (e) {
            console.error('Failed to save to localStorage:', e);
        }
    }

    loadFromStorage() {
        try {
            const savedMessages = localStorage.getItem('chatMessages');
            const savedUser = localStorage.getItem('chatUser');

            if (savedMessages) {
                this.messages = JSON.parse(savedMessages);
            }

            if (savedUser) {
                this.currentUser = savedUser;
            }
        } catch (e) {
            console.error('Failed to load from localStorage:', e);
            this.messages = [];
            this.currentUser = '';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ChatApp();
});
