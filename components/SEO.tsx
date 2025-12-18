
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  image?: string;
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  keywords, 
  image = "https://res.cloudinary.com/dpjpfxrsl/image/upload/v1764584061/design_for_the_forward_thinkers_alqtwy.png" 
}) => {
  const location = useLocation();
  const canonicalUrl = `https://visualmotion.co.za${location.pathname}`;

  useEffect(() => {
    // 1. Update Title
    document.title = title;
    
    // Helper to update or create meta tags
    const updateMeta = (name: string, content: string, attribute = 'name') => {
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Basic Meta Tags
    if (description) {
      updateMeta('description', description);
    }
    if (keywords) {
      updateMeta('keywords', keywords);
    }

    // 3. Open Graph (Facebook / LinkedIn)
    updateMeta('og:title', title, 'property');
    if (description) updateMeta('og:description', description, 'property');
    updateMeta('og:url', canonicalUrl, 'property');
    updateMeta('og:image', image, 'property');
    updateMeta('og:type', 'website', 'property');
    updateMeta('og:site_name', 'Visualmotion', 'property');

    // 4. Twitter Card
    updateMeta('twitter:card', 'summary_large_image', 'name');
    updateMeta('twitter:title', title, 'name');
    if (description) updateMeta('twitter:description', description, 'name');
    updateMeta('twitter:image', image, 'name');

    // 5. Canonical Link
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

  }, [title, description, keywords, image, canonicalUrl]);

  return null;
};

export default SEO;
