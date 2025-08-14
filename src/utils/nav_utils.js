import { useEffect, useState } from "react";

const useHeaderScroll = () => {
    const [isHidden, setIsHidden] = useState(false);
    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setIsHidden(currentScrollY > lastScrollY);
            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return isHidden;
};

export default useHeaderScroll;
