export default class Validator {
    validateUsername(username) {
        const allowed  = /^[A-Za-z0-9_-]+$/;
        
        const startEnd = /^[A-Za-z].*[A-Za-z]$/;

        const noFourDigits = /\d{4,}/;
    
        if (!allowed.test(username)) {
            return false;
        }

        if (!startEnd.test(username)) {
            return false;
        }

        if (noFourDigits.test(username)) {
            return false;
        }

        return true;
    }
}    
