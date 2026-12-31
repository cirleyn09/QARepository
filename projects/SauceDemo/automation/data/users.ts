export const USERS = {
    standard: {
        username: 'standard_user',
        password: 'secret_sauce',
    },

    locked: {
        username: 'locked_out_user',
        password: 'secret_sauce',
    },

    invalid: {
        username: 'invalid_user',
        password: 'secret_sauce',
    },

    wrongPassword: {
        username: 'standard_user',
        password: 'invalid_password',
    },

    emptyUsername: {
        username: '',
        password: 'secret_sauce',
    },

    emptyPassword: {
        username: 'standard_user',
        password: '',
    },
} as const;

export const LOGIN_ERRORS = {
    invalidCredentials:
        'Epic sadface: Username and password do not match any user in this service',

    lockedUser:
        'Epic sadface: Sorry, this user has been locked out.',

    usernameRequired:
        'Epic sadface: Username is required',

    passwordRequired:
        'Epic sadface: Password is required',
} as const;