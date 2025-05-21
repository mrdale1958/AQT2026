import React, { useContext } from 'react';
import { ConfigContext } from '../ConfigContext';
import footerContent from '../locale/en/footer.json';

const FooterBox = ({ page, onClick }) => {
  const { navButtons, homeButton } = useContext(ConfigContext);

  // Determine triangle and home button classes
  const triangleClass = page ? `footer-triangle ${page}` : 'footer-triangle hide';
  const homeClass = page ? 'footer-home' : 'footer-home hide';

  return (
    <div className="button_holder">
      <svg className={triangleClass}>
        <polygon points="0,0 54,0 27,50" style={{ strokeWidth: "px" }} />
      </svg>
      {navButtons.map(btn => (
        <button
          key={btn.key}
          className={`naviBtn ${btn.className}`}
          onClick={() => onClick(btn.route)}
        >
          {footerContent[btn.labelKey]}
        </button>
      ))}
      <img
        alt={footerContent.homeAlt}
        src={homeButton.icon}
        className={homeClass}
        onClick={() => onClick(homeButton.route)}
      />
    </div>
  );
};

export default FooterBox;


