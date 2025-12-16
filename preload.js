// This script runs BEFORE the main content of the website is loaded.

window.addEventListener('DOMContentLoaded', () => {

    // Selectors for the video player elements
    const PLAYER_CONTAINER_ID = 'room_video_match';
    const VIDEO_TAG_ID = 'room_video_match_html5_api'; 
    
    let isLayoutEnforced = false; 

    //Tweak 1: Define CSS Styles
    const applyCustomStyles = () => {
        const styleId = 'custom-camel-styles';
        let customStyle = document.getElementById(styleId);

        if (!customStyle) {
            customStyle = document.createElement('style');
            customStyle.id = styleId;
            document.head.appendChild(customStyle);
            console.log('[LOG] CSS: Custom style tag created and injected.');
        }

        customStyle.textContent = `
           
            /* A. HIDE ALL CLUTTER */
            header, .header, .footer-section, .sidebar-panel, .ad-banner, .ad-unit, 
            .related-content-section, .latest-news-ticker, .swiper-wrapper, .swiper-slide,
            .roomBox-notice, .draggable-content-en, .roomHeader, .MuiDialog-root, 
            .MuiModal-root {         
                display: none !important;
            }
            
            /* B. HIDE CHAT/TABS */
            .roomTab, .roomLiveChat-form, .roomLiveChat-container, 
            .comment-section-wrapper, #disqus_thread, .chat-widget-area {         
                display: none !important;
            }

            /* C. MAXIMIZE CONTENT CONTAINERS */
            body, #__next, .app, .app-room, .main-content-wrapper, .page-container { 
                height: 100vh !important; 
                width: 100vw !important;  
                margin: 0 !important;
                padding: 0 !important;
                overflow: hidden !important; 
            }

            /*Hide background wrapper */
            .app-bg-wrapper {
                 display: none !important;
            }
            
            /*  Bring the video controls to the front */
            .vjs-control-bar {
                z-index: 2147483648 !important; /* One level higher than the player's fixed layer */
            }
        `;
    };

    // Layout Enforcement Function
    const enforceLayout = () => {
        console.log(`\n[ENFORCEMENT CYCLE] Starting Aggressive Lock.`);
        
        applyCustomStyles();
        
        const container = document.getElementById(PLAYER_CONTAINER_ID);
        
        const styleProps = {
            'width': '100vw',
            'height': '100vh',
            'position': 'fixed',
            'top': '0',
            'left': '0',
            'z-index': '2147483647' // Player container z-index
        };

        const applyLockStyles = (element, name) => {
            if (element) {
                for (const prop in styleProps) {
                    element.style.setProperty(prop, styleProps[prop], 'important');
                }
                console.log(`[LOG] LOCK STYLE: Applied fixed 100vh/100vw to ${name}.`);
            } else {
                 console.log(`[LOG] LOCK STYLE: Target ${name} not found (during enforcement).`);
            }
        };

        // Lock the Outer Container IMMEDIATELY
        applyLockStyles(container, 'Player Container');
        
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        
        //Wait for Inner Video Tag and Lock It
        setTimeout(() => {
            const video = document.getElementById(VIDEO_TAG_ID);
            applyLockStyles(video, 'Video Tag (Delayed)');
            
            if (video) {
                const videoParent = video.parentElement;
                if (videoParent) {
                     applyLockStyles(videoParent, 'Video Tag Parent (Delayed)');
                }
            }
            
            isLayoutEnforced = true;
            console.log('[LOG] ENFORCEMENT SUCCESS: Layout is now locked.');
            
        }, 500); // 500ms delay to allow inner player components to render
    };
    
  
    
    //Initial application of styles 
    applyCustomStyles();

    // etup the MutationObserver 
    const observer = new MutationObserver((mutationsList, observer) => {
        const playerContainer = document.getElementById(PLAYER_CONTAINER_ID);
        
        if (playerContainer && !isLayoutEnforced) {
            console.warn('!!! PLAYER ELEMENT FOUND IN DOM !!! Triggering enforcement.');
            observer.disconnect(); 
            enforceLayout();
        }
    });

    observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    
    //Add a fallback timer 
    setTimeout(() => {
        const playerContainer = document.getElementById(PLAYER_CONTAINER_ID);
        if (playerContainer && !isLayoutEnforced) {
            console.warn('!!! OBSERVER FALLBACK FIRED !!! Triggering enforcement.');
            observer.disconnect();
            enforceLayout();
        }
    }, 5000); 

    // Add a listener to handle window resize maximize events
    let resizeTimeout;
    window.addEventListener('resize', () => {
        if (isLayoutEnforced) {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                console.warn('!!! WINDOW RESIZE DETECTED !!! Re-applying layout enforcement.');
                enforceLayout();
            }, 50); 
        }
    });
});