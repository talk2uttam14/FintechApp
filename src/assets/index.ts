import LoginBG from './images/loginBG.svg';
import arrow_down from './images/arrow_down.svg';
import nav_back_icon from './images/nav_back_icon.svg';

// import global_pay_logo from './images/globalpay_logo.svg';

/**
 * Centralized Image assets (PNG, JPG, etc.)
 * Usage: source={Images.logo}
 */
export const Images = {
    global_pay_logo: require('./icons/globalpay_logo.png'),
};

/**
 * Centralized SVG assets as React Components
 * Usage: <SVGs.LoginBG />
 */
export const SVGs = {
    LoginBG,
    arrow_down,
    nav_back_icon
};
