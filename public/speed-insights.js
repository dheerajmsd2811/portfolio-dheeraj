/**
 * Vercel Speed Insights initialization
 * This script loads and initializes Speed Insights for performance monitoring
 */
(function() {
  'use strict';
  
  // Initialize the Speed Insights queue
  if (window.si) return;
  
  window.si = function(...params) {
    window.siq = window.siq || [];
    window.siq.push(params);
  };
  
  // Check if we're in development
  function isDevelopment() {
    try {
      return window.location.hostname === 'localhost' || 
             window.location.hostname === '127.0.0.1' ||
             window.location.hostname === '';
    } catch {
      return false;
    }
  }
  
  // Determine the script source
  function getScriptSrc() {
    if (isDevelopment()) {
      return 'https://va.vercel-scripts.com/v1/speed-insights/script.debug.js';
    }
    return '/_vercel/speed-insights/script.js';
  }
  
  // Load the Speed Insights script
  function loadSpeedInsights() {
    const src = getScriptSrc();
    
    // Check if script is already loaded
    if (document.head.querySelector('script[src*="' + src + '"]')) {
      return;
    }
    
    const script = document.createElement('script');
    script.src = src;
    script.defer = true;
    
    // Add SDK metadata
    script.dataset.sdkn = '@vercel/speed-insights';
    script.dataset.sdkv = '2.1.1';
    
    script.onerror = function() {
      console.log(
        '[Vercel Speed Insights] Failed to load script from ' + src + 
        '. Please check if any content blockers are enabled and try again.'
      );
    };
    
    document.head.appendChild(script);
  }
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadSpeedInsights);
  } else {
    loadSpeedInsights();
  }
})();
