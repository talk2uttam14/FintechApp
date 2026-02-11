class AuthService {
  private loggedIn = false;

  isLoggedIn() {
    return this.loggedIn;
  }

  setLoggedIn(value: boolean) {
    this.loggedIn = value;
  }

  login() {
    this.loggedIn = true;
  }

  logout() {
    this.loggedIn = false;
  }

  hasAccount() {
    return true;
  }
}

export const authService = new AuthService();
