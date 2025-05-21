import React from 'react';
import DOMPurify from 'dompurify';

const Info = ({ buttontext, mdtext }) => {
  const heading = buttontext ? <h2>{buttontext}</h2> : null;
  const cleanHtml = DOMPurify.sanitize(mdtext);

  return (
    <div className="info">
      {heading}
      <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />
    </div>
  );
};

export default Info;
