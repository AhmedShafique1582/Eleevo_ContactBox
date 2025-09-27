document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            clearErrors();
            
            // Get form data
            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            
            // Validate Full Name
            if (!fullName) {
                showError('fullName', 'nameError', 'Please enter your full name.');
                isValid = false;
            } else if (fullName.length < 2) {
                showError('fullName', 'nameError', 'Name must be at least 2 characters long.');
                isValid = false;
            }
            
            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email) {
                showError('email', 'emailError', 'Please enter your email address.');
                isValid = false;
            } else if (!emailRegex.test(email)) {
                showError('email', 'emailError', 'Please enter a valid email address.');
                isValid = false;
            }
            
            // Validate Subject
            if (!subject) {
                showError('subject', 'subjectError', 'Please enter a subject.');
                isValid = false;
            } else if (subject.length < 3) {
                showError('subject', 'subjectError', 'Subject must be at least 3 characters long.');
                isValid = false;
            }
            
            // Validate Message
            if (!message) {
                showError('message', 'messageError', 'Please enter your message.');
                isValid = false;
            } else if (message.length < 10) {
                showError('message', 'messageError', 'Message must be at least 10 characters long.');
                isValid = false;
            }
            
            // If form is valid, show success message
            if (isValid) {
                showSuccess();
                this.reset();
            }
        });
        
        // Real-time validation
        document.getElementById('email').addEventListener('blur', function() {
            const email = this.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                showError('email', 'emailError', 'Please enter a valid email address.');
            } else {
                clearFieldError('email', 'emailError');
            }
        });
        
        function showError(fieldId, errorId, message) {
            const field = document.getElementById(fieldId);
            const errorDiv = document.getElementById(errorId);
            
            field.classList.add('error');
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
        
        function clearFieldError(fieldId, errorId) {
            const field = document.getElementById(fieldId);
            const errorDiv = document.getElementById(errorId);
            
            field.classList.remove('error');
            errorDiv.style.display = 'none';
        }
        
        function clearErrors() {
            const fields = ['fullName', 'email', 'subject', 'message'];
            const errors = ['nameError', 'emailError', 'subjectError', 'messageError'];
            
            fields.forEach((fieldId, index) => {
                clearFieldError(fieldId, errors[index]);
            });
            
            document.getElementById('successMessage').style.display = 'none';
        }
        
        function showSuccess() {
            const successMsg = document.getElementById('successMessage');
            successMsg.style.display = 'block';
            
            // Scroll to top to show success message
            document.querySelector('.form-container').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        }
        
        // Clear errors when user starts typing
        ['fullName', 'email', 'subject', 'message'].forEach(fieldId => {
            document.getElementById(fieldId).addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    this.classList.remove('error');
                    const errorId = fieldId === 'fullName' ? 'nameError' : 
                                   fieldId === 'email' ? 'emailError' :
                                   fieldId === 'subject' ? 'subjectError' : 'messageError';
                    document.getElementById(errorId).style.display = 'none';
                }
            });
        });