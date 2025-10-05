import { useEffect } from "react";
import axiosInstant from "../../utils/axiosInstant";

const URL = import.meta.env.VITE_API_URL;

const Favicon = () => {
    useEffect(() => {
        const fetchFavicon = async () => {
            try {
                const res = await axiosInstant.get(`${URL}/getGeneral`);
                const faviconPath = res.data.favicon;
                const fullFaviconUrl = `/upload/setting/${faviconPath}`;

                let link = document.querySelector("link[rel~='icon']");
                if (!link) {
                    link = document.createElement("link");
                    link.rel = "icon";
                    document.head.appendChild(link);
                }
                link.href = fullFaviconUrl;
            } catch (error) {
                console.error("Failed to fetch favicon:", error);
            }
        };

        fetchFavicon();
    }, []);

    return null; // No UI
};

export default Favicon;

// import { useEffect } from "react";

// const Favicon = () => {
//   // effect to update favicon
//   useEffect(() => {
//     let link = document.querySelector("link[rel~='icon']");
//     if (!link) {
//       link = document.createElement("link");
//       link.rel = "icon";
//       document.getElementsByTagName("head")[0].appendChild(link);
//     }
//     link.href = "https://img.freepik.com/free-vector/branding-identity-corporate-logo-vector-design-template_460848-13935.jpg";
//   }, []);

//   return null;
// };

// export default Favicon
