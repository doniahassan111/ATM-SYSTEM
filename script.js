
        // Language support
        const languageText = {
            ar: {
                welcome: "مرحباً بك",
                enterPin: "الرجاء إدخال الرقم السري",
                enter4Digits: "أدخل 4 أرقام",
                mainMenuTitle: "القائمة الرئيسية",
                mainMenuMsg: "اختر العملية المطلوبة",
                withdraw: "سحب نقدي",
                deposit: "إيداع",
                balance: "عرض الرصيد",
                transfer: "تحويل",
                history: "السجل",
                exit: "خروج",
                withdrawTitle: "سحب نقدي",
                withdrawMsg: "أدخل المبلغ للسحب",
                withdrawMax: "الحد الأقصى: 5000 ريال",
                depositTitle: "إيداع",
                depositMsg: "أدخل المبلغ للإيداع",
                balanceTitle: "رصيد الحساب",
                balanceMsg: "اضغط موافق للعودة للقائمة",
                transferTitle: "تحويل الأموال",
                transferAccountMsg: "أدخل رقم الحساب",
                transferAccountHint: "رقم الحساب المراد التحويل إليه",
                transferAmountMsg: "أدخل المبلغ للتحويل",
                transferAmountHint: "إلى الحساب: ",
                historyTitle: "السجل المصرفي",
                processing: "جاري معالجة العملية...",
                cancel: "إلغاء",
                ok: "موافق",
                bankName: "بنك الرقمية | Digital Bank",
                statusReady: "جاهز للخدمة",
                receipt: "إيصال",
                security: "معاملات آمنة ومشفرة",
                contact: "للخدمة العملاء: 920000000",
                success: "تمت العملية بنجاح",
                error: "خطأ",
                insufficientFunds: "الرصيد غير كافي",
                invalidAmount: "قيمة غير صالحة",
                logout: "شكراً لاستخدام الخدمة",
                logoutMsg: "الرجاء أخذ البطاقة",
                goodbye: "مع السلامة",
                invalidPinAttempts: 'محاولات متبقية:',
                invalidPinBlocked: 'تم حظر البطاقة - كثرة المحاولات الخاطئة',
                invalidOption: 'اختيار غير صحيح',
                invalidAccount: 'يجب أن يكون رقم الحساب 8 أرقام على الأقل',
                withdrawSuccess: 'تم السحب بنجاح',
                depositSuccess: 'تم الإيداع بنجاح',
                transferSuccess: 'تم التحويل بنجاح',
                noTransactions: 'لا توجد معاملات'
            },
            en: {
                welcome: "Welcome",
                enterPin: "Please enter your PIN",
                enter4Digits: "Enter 4 digits",
                mainMenuTitle: "Main Menu",
                mainMenuMsg: "Please select an operation",
                withdraw: "Withdraw",
                deposit: "Deposit",
                balance: "Balance",
                transfer: "Transfer",
                history: "History",
                exit: "Exit",
                withdrawTitle: "Withdraw Cash",
                withdrawMsg: "Enter amount to withdraw",
                withdrawMax: "Max: 5000 SAR",
                depositTitle: "Deposit",
                depositMsg: "Enter amount to deposit",
                balanceTitle: "Account Balance",
                balanceMsg: "Press OK to return to menu",
                transferTitle: "Transfer Money",
                transferAccountMsg: "Enter account number",
                transferAccountHint: "Recipient account number",
                transferAmountMsg: "Enter amount to transfer",
                transferAmountHint: "To account: ",
                historyTitle: "Transaction History",
                processing: "Processing transaction...",
                cancel: "Cancel",
                ok: "OK",
                bankName: "Digital Bank | بنك الرقمية",
                statusReady: "Ready",
                receipt: "Receipt",
                security: "Secure Transactions",
                contact: "Customer Service: 920000000",
                success: "Operation completed successfully",
                error: "Error",
                insufficientFunds: "Insufficient funds",
                invalidAmount: "Invalid amount",
                logout: "Thank you for your service",
                logoutMsg: "Please take your card",
                goodbye: "Goodbye",
                invalidPinAttempts: 'Attempts remaining:',
                invalidPinBlocked: 'Card blocked - too many invalid attempts',
                invalidOption: 'Invalid option',
                invalidAccount: 'Account number must be at least 8 digits',
                withdrawSuccess: 'Withdrawal successful',
                depositSuccess: 'Deposit successful',
                transferSuccess: 'Transfer successful',
                noTransactions: 'No transactions'
            }
        };

        // ATM System State
        const STATE = {
            WELCOME: 'welcome',
            PIN: 'pin',
            MENU: 'menu',
            WITHDRAW: 'withdraw',
            DEPOSIT: 'deposit',
            BALANCE: 'balance',
            TRANSFER: 'transfer',
            TRANSFER_ACCOUNT: 'transfer_account',
            TRANSFER_AMOUNT: 'transfer_amount',
            HISTORY: 'history',
            EXIT: 'exit'
        };

        let currentLanguage = 'ar';
        let currentState = STATE.PIN;
        let pinAttempts = 0;
        let enteredPin = '';
        let currentAmount = '';
        let transferAccount = '';
        let currentUser = null;
        
        // Sample user data
        const users = {
            '1234567890123456': {
                pin: '1234',
                name: 'Donia Hassan',
                balance: 2547.85,
                accountNumber: '****9935',
                transactions: [
                    { type: 'Withdrawal', amount: -200, date: '2025-08-10 14:30', location: 'ATM #1001' },
                    { type: 'Deposit', amount: 500, date: '2025-08-09 10:15', location: 'ATM #1001' },
                    { type: 'Withdrawal', amount: -100, date: '2025-08-08 16:45', location: 'ATM #1002' }
                ]
            },
            '9876543210987654': {
                pin: '6789',
                name: 'Mohammad Allam',
                balance: 9234.50,
                accountNumber: '****56789',
                transactions: [
                    { type: 'Transfer Out', amount: -300, date: '2025-08-11 09:20', location: 'Online' },
                    { type: 'Deposit', amount: 1000, date: '2025-08-10 11:30', location: 'Branch' }
                ]
            }
        };

        // DOM elements
        const display = document.getElementById('display');
        const displayTitle = document.getElementById('display-title');
        const displayMessage = document.getElementById('display-message');
        const displaySecondary = document.getElementById('display-secondary');
        const displayAmount = document.getElementById('display-amount');
        const langArBtn = document.getElementById('lang-ar');
        const langEnBtn = document.getElementById('lang-en');
        const keypadContainer = document.getElementById('keypad-container');
        const menuContainer = document.getElementById('menu-container');

        // Initialize ATM
        function initATM() {
            console.log("[SYSTEM] Initializing ATM...");
            currentState = STATE.PIN;
            updateDisplay();
            display.classList.add('active');
            keypadContainer.style.display = 'block';
            menuContainer.style.display = 'none';
        }

        // Update UI text based on current language
        function updateUIText() {
            const text = languageText[currentLanguage];
            document.getElementById('bank-name').textContent = text.bankName;
            document.getElementById('status-text').textContent = text.statusReady;
            document.getElementById('cancel-text').textContent = text.cancel;
            document.getElementById('ok-text').textContent = text.ok;
            document.getElementById('receipt-text').textContent = text.receipt;
            document.getElementById('security-text').textContent = text.security;
            document.getElementById('contact-text').textContent = text.contact;
            
            // Update menu buttons
            document.getElementById('withdraw-text').textContent = text.withdraw;
            document.getElementById('deposit-text').textContent = text.deposit;
            document.getElementById('balance-text').textContent = text.balance;
            document.getElementById('transfer-text').textContent = text.transfer;
            document.getElementById('history-text').textContent = text.history;
            document.getElementById('exit-text').textContent = text.exit;
            
            // Update language buttons
            langArBtn.classList.toggle('active', currentLanguage === 'ar');
            langEnBtn.classList.toggle('active', currentLanguage === 'en');
            
            // Update display based on current state
            refreshDisplay();
        }

        // Refresh display based on current state and language
        function refreshDisplay() {
            const text = languageText[currentLanguage];
            
            switch(currentState) {
                case STATE.PIN:
                    updateDisplay(text.enterPin, text.enter4Digits, '____');
                    keypadContainer.style.display = 'block';
                    menuContainer.style.display = 'none';
                    break;
                case STATE.MENU:
                    showMainMenu();
                    break;
                case STATE.WITHDRAW:
                    updateDisplay(text.withdrawMsg, text.withdrawMax, formatCurrency(parseInt(currentAmount) || 0));
                    keypadContainer.style.display = 'block';
                    menuContainer.style.display = 'none';
                    break;
                case STATE.DEPOSIT:
                    updateDisplay(text.depositMsg, '', formatCurrency(parseInt(currentAmount) || 0));
                    keypadContainer.style.display = 'block';
                    menuContainer.style.display = 'none';
                    break;
                case STATE.BALANCE:
                    updateDisplay(text.balanceTitle, text.balanceMsg, formatCurrency(currentUser.balance));
                    keypadContainer.style.display = 'none';
                    menuContainer.style.display = 'none';
                    break;
                case STATE.TRANSFER_ACCOUNT:
                    updateDisplay(text.transferAccountMsg, text.transferAccountHint, transferAccount);
                    keypadContainer.style.display = 'block';
                    menuContainer.style.display = 'none';
                    break;
                case STATE.TRANSFER_AMOUNT:
                    updateDisplay(text.transferAmountMsg, text.transferAmountHint + transferAccount, formatCurrency(parseInt(currentAmount) || 0));
                    keypadContainer.style.display = 'block';
                    menuContainer.style.display = 'none';
                    break;
                case STATE.HISTORY:
                    showHistory();
                    keypadContainer.style.display = 'none';
                    menuContainer.style.display = 'none';
                    break;
                case STATE.EXIT:
                    updateDisplay(text.logout, text.logoutMsg, '');
                    keypadContainer.style.display = 'none';
                    menuContainer.style.display = 'none';
                    break;
            }
        }

        // Update display with animation
        function updateDisplay(message = '', secondary = '', amount = '') {
            displayMessage.style.opacity = '0';
            displaySecondary.style.opacity = '0';
            displayAmount.style.opacity = '0';
            
            setTimeout(() => {
                displayMessage.textContent = message;
                displaySecondary.textContent = secondary;
                displayAmount.innerHTML = amount;
                
                displayMessage.style.opacity = '1';
                displayMessage.style.animation = 'messageSlide 0.8s ease-out';
                
                if (secondary) {
                    displaySecondary.style.opacity = '1';
                    displaySecondary.style.animation = 'secondaryFade 1s ease-out 0.3s both';
                }
                
                if (amount) {
                    displayAmount.style.opacity = '1';
                    displayAmount.style.animation = 'amountCount 0.8s ease-out';
                }
            }, 200);
        }

        // Format currency based on language
        function formatCurrency(amount) {
            if (currentLanguage === 'ar') {
                return new Intl.NumberFormat('ar-SA', {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                }).format(amount) + ' ريال';
            } else {
                return 'SAR ' + new Intl.NumberFormat('en-US', {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0
                }).format(amount);
            }
        }

        // Press key handler
        function pressKey(key) {
            const text = languageText[currentLanguage];
            
            switch(currentState) {
                case STATE.PIN:
                    if (enteredPin.length < 4) {
                        enteredPin += key;
                        let display = '*'.repeat(enteredPin.length) + '_'.repeat(4 - enteredPin.length);
                        updateDisplay(text.enterPin, text.enter4Digits, display);
                    }
                    break;
                
                case STATE.WITHDRAW:
                case STATE.DEPOSIT:
                case STATE.TRANSFER_AMOUNT:
                    if (currentAmount.length < 6) {
                        if (currentAmount === '0') currentAmount = '';
                        currentAmount += key;
                        updateDisplay(
                            currentState === STATE.WITHDRAW ? text.withdrawMsg : 
                            currentState === STATE.DEPOSIT ? text.depositMsg : text.transferAmountMsg,
                            currentState === STATE.TRANSFER_AMOUNT ? text.transferAmountHint + transferAccount : 
                            currentState === STATE.WITHDRAW ? text.withdrawMax : '',
                            formatCurrency(parseInt(currentAmount) || 0)
                        );
                    }
                    break;
                
                case STATE.TRANSFER_ACCOUNT:
                    if (transferAccount.length < 10) {
                        transferAccount += key;
                        updateDisplay(text.transferAccountMsg, text.transferAccountHint, transferAccount);
                    }
                    break;
            }
        }

        // Enter key handler
        function enterPressed() {
            const text = languageText[currentLanguage];
            
            switch(currentState) {
                case STATE.PIN:
                    validatePin();
                    break;
                
                case STATE.WITHDRAW:
                    processWithdrawal();
                    break;
                
                case STATE.DEPOSIT:
                    processDeposit();
                    break;
                
                case STATE.TRANSFER_ACCOUNT:
                    if (transferAccount.length >= 8) {
                        currentState = STATE.TRANSFER_AMOUNT;
                        currentAmount = '';
                        updateDisplay(text.transferAmountMsg, text.transferAmountHint + transferAccount, '0');
                    } else {
                        showNotification(text.invalidAccount, 'error');
                    }
                    break;
                
                case STATE.TRANSFER_AMOUNT:
                    processTransfer();
                    break;
                
                case STATE.BALANCE:
                case STATE.HISTORY:
                    showMainMenu();
                    break;
            }
        }

        // Cancel operation handler
        function cancelOperation() {
            const text = languageText[currentLanguage];
            
            switch(currentState) {
                case STATE.PIN:
                    enteredPin = '';
                    updateDisplay(text.enterPin, text.enter4Digits, '____');
                    break;
                
                case STATE.MENU:
                    exitATM();
                    break;
                
                case STATE.WITHDRAW:
                case STATE.DEPOSIT:
                case STATE.TRANSFER_AMOUNT:
                case STATE.TRANSFER_ACCOUNT:
                    currentAmount = '';
                    transferAccount = '';
                    showMainMenu();
                    break;
                
                default:
                    showMainMenu();
                    break;
            }
        }

        // Validate PIN
        function validatePin() {
            const text = languageText[currentLanguage];
            
            if (enteredPin.length !== 4) {
                showNotification(text.enter4Digits, 'warning');
                return;
            }
            
            // Find user by PIN (in real system we would use card number)
            for (const cardNumber in users) {
                if (users[cardNumber].pin === enteredPin) {
                    currentUser = users[cardNumber];
                    break;
                }
            }
            
            if (currentUser) {
                showNotification(text.success, 'success');
                enteredPin = '';
                setTimeout(() => {
                    showMainMenu();
                }, 1500);
            } else {
                pinAttempts++;
                if (pinAttempts >= 3) {
                    showNotification(text.invalidPinBlocked, 'error');
                    setTimeout(() => {
                        exitATM();
                    }, 3000);
                } else {
                    showNotification(`${text.invalidPinAttempts} ${3 - pinAttempts}`, 'error');
                    enteredPin = '';
                    updateDisplay(text.enterPin, text.enter4Digits, '____');
                }
            }
        }

        // Show main menu
        function showMainMenu() {
            const text = languageText[currentLanguage];
            currentState = STATE.MENU;
            displayTitle.textContent = text.mainMenuTitle;
            updateDisplay(
                text.mainMenuMsg,
                '',
                ''
            );
            keypadContainer.style.display = 'none';
            menuContainer.style.display = 'block';
        }

        // Start withdrawal
        function startWithdrawal() {
            const text = languageText[currentLanguage];
            currentState = STATE.WITHDRAW;
            currentAmount = '';
            updateDisplay(text.withdrawMsg, text.withdrawMax, '0');
            keypadContainer.style.display = 'block';
            menuContainer.style.display = 'none';
        }

        // Process withdrawal
        function processWithdrawal() {
            const text = languageText[currentLanguage];
            const amount = parseInt(currentAmount) || 0;
            
            if (amount <= 0) {
                showNotification(text.invalidAmount, 'warning');
                return;
            }
            
            if (amount > 5000) {
                showNotification(text.withdrawMax, 'warning');
                return;
            }
            
            if (amount > currentUser.balance) {
                showNotification(text.insufficientFunds, 'error');
                return;
            }
            
            // Simulate processing
            updateDisplay(text.processing, '', '');
            displayMessage.classList.add('processing');
            
            setTimeout(() => {
                currentUser.balance -= amount;
                displayMessage.classList.remove('processing');
                showNotification(`${text.withdrawSuccess} ${formatCurrency(amount)}`, 'success');
                
                // Add transaction
                currentUser.transactions.unshift({
                    type: 'Withdrawal',
                    amount: -amount,
                    date: new Date().toLocaleString(),
                    location: 'ATM #1001'
                });
                
                setTimeout(() => {
                    updateDisplay(
                        text.withdrawSuccess,
                        `${text.balanceTitle}: ${formatCurrency(currentUser.balance)}`,
                        formatCurrency(amount)
                    );
                    
                    setTimeout(() => {
                        showMainMenu();
                    }, 3000);
                }, 1000);
            }, 2000);
        }

        // Start deposit
        function startDeposit() {
            const text = languageText[currentLanguage];
            currentState = STATE.DEPOSIT;
            currentAmount = '';
            updateDisplay(text.depositMsg, '', '0');
            keypadContainer.style.display = 'block';
            menuContainer.style.display = 'none';
        }

        // Process deposit
        function processDeposit() {
            const text = languageText[currentLanguage];
            const amount = parseInt(currentAmount) || 0;
            
            if (amount <= 0) {
                showNotification(text.invalidAmount, 'warning');
                return;
            }
            
            // Simulate processing
            updateDisplay(text.processing, '', '');
            displayMessage.classList.add('processing');
            
            setTimeout(() => {
                currentUser.balance += amount;
                displayMessage.classList.remove('processing');
                showNotification(`${text.depositSuccess} ${formatCurrency(amount)}`, 'success');
                
                // Add transaction
                currentUser.transactions.unshift({
                    type: 'Deposit',
                    amount: amount,
                    date: new Date().toLocaleString(),
                    location: 'ATM #1001'
                });
                
                setTimeout(() => {
                    updateDisplay(
                        text.depositSuccess,
                        `${text.balanceTitle}: ${formatCurrency(currentUser.balance)}`,
                        formatCurrency(amount)
                    );
                    
                    setTimeout(() => {
                        showMainMenu();
                    }, 3000);
                }, 1000);
            }, 2000);
        }

        // Show balance
        function showBalance() {
            const text = languageText[currentLanguage];
            currentState = STATE.BALANCE;
            updateDisplay(
                text.balanceTitle,
                text.balanceMsg,
                formatCurrency(currentUser.balance)
            );
        }

        // Start transfer
        function startTransfer() {
            const text = languageText[currentLanguage];
            currentState = STATE.TRANSFER_ACCOUNT;
            transferAccount = '';
            updateDisplay(text.transferAccountMsg, text.transferAccountHint, '');
            keypadContainer.style.display = 'block';
            menuContainer.style.display = 'none';
        }

        // Process transfer
        function processTransfer() {
            const text = languageText[currentLanguage];
            const amount = parseInt(currentAmount) || 0;
            
            if (amount <= 0) {
                showNotification(text.invalidAmount, 'warning');
                return;
            }
            
            if (amount > currentUser.balance) {
                showNotification(text.insufficientFunds, 'error');
                return;
            }
            
            // Simulate processing
            updateDisplay(text.processing, '', '');
            displayMessage.classList.add('processing');
            
            setTimeout(() => {
                currentUser.balance -= amount;
                displayMessage.classList.remove('processing');
                showNotification(`${text.transferSuccess} ${formatCurrency(amount)}`, 'success');
                
                // Add transaction
                currentUser.transactions.unshift({
                    type: 'Transfer Out',
                    amount: -amount,
                    date: new Date().toLocaleString(),
                    location: 'ATM #1001',
                    recipient: transferAccount.slice(-4)
                });
                
                setTimeout(() => {
                    updateDisplay(
                        text.transferSuccess,
                        `${text.balanceTitle}: ${formatCurrency(currentUser.balance)}`,
                        formatCurrency(amount)
                    );
                    
                    setTimeout(() => {
                        transferAccount = '';
                        currentAmount = '';
                        showMainMenu();
                    }, 3000);
                }, 1000);
            }, 2000);
        }

        // Show transaction history
        function showHistory() {
            const text = languageText[currentLanguage];
            currentState = STATE.HISTORY;
            
            let historyHTML = `<div class="history-screen">`;
            
            if (currentUser.transactions.length === 0) {
                historyHTML += `<div style="text-align: center; padding: 20px; color: var(--medium-gray);">${text.noTransactions}</div>`;
            } else {
                currentUser.transactions.slice(0, 5).forEach(transaction => {
                    const amountClass = transaction.amount > 0 ? 'positive' : 'negative';
                    const amountPrefix = transaction.amount > 0 ? '+' : '';
                    
                    historyHTML += `
                        <div class="history-item">
                            <div>
                                <div class="history-type">${transaction.type}</div>
                                <div class="history-date">${transaction.date}</div>
                            </div>
                            <div class="history-amount ${amountClass}">
                                ${amountPrefix}${formatCurrency(Math.abs(transaction.amount))}
                            </div>
                        </div>
                    `;
                });
            }
            
            historyHTML += `</div>`;
            
            updateDisplay(
                text.historyTitle,
                text.balanceMsg,
                historyHTML
            );
        }

        // Exit ATM
        function exitATM() {
            const text = languageText[currentLanguage];
            currentState = STATE.EXIT;
            updateDisplay(text.logout, text.logoutMsg, '');
            
            setTimeout(() => {
                updateDisplay(text.goodbye, '', '');
                setTimeout(() => {
                    // Reset system
                    pinAttempts = 0;
                    enteredPin = '';
                    currentAmount = '';
                    transferAccount = '';
                    currentUser = null;
                    initATM();
                }, 2000);
            }, 2000);
        }

        // Show notification
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `alert alert-${type}`;
            
            const icon = type === 'success' ? 'check-circle' : 
                        type === 'error' ? 'exclamation-triangle' : 
                        type === 'warning' ? 'exclamation-circle' : 'info-circle';
            
            notification.innerHTML = `
                <i class="fas fa-${icon}"></i>
                <span>${message}</span>
            `;
            
            const notificationCenter = document.getElementById('notification-center');
            notificationCenter.appendChild(notification);
            
            // Show notification
            setTimeout(() => {
                notification.classList.add('show');
            }, 100);
            
            // Hide notification
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 500);
            }, 4000);
        }

        // Language switching
        langArBtn.addEventListener('click', () => {
            if (currentLanguage !== 'ar') {
                currentLanguage = 'ar';
                document.documentElement.dir = 'rtl';
                updateUIText();
            }
        });

        langEnBtn.addEventListener('click', () => {
            if (currentLanguage !== 'en') {
                currentLanguage = 'en';
                document.documentElement.dir = 'ltr';
                updateUIText();
            }
        });

        // Initialize ATM
        document.addEventListener('DOMContentLoaded', function() {
            initATM();
            updateUIText();
        });