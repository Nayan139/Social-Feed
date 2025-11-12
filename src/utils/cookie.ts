export const setCookie = (name: string, value: string, days: number): void => {
    try {
        const expires = new Date();
        expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
    } catch {
        console.error(`Failed to set cookie with name: ${name}`);
    }   
};
export const getCookie = (name: string): string | null => {
    try {
        const nameEQ = name + "=";
        const ca = document.cookie.split(";");
        for (const raw of ca) {
            const c = raw.trimStart();
            if (c.startsWith(nameEQ))
                return c.substring(nameEQ.length, c.length);
        }
        return null;
    } catch {
        console.error(`Failed to get cookie with name: ${name}`);
        return null;
    }
};  

export const deleteCookie = (name: string): void => {
    try {
        document.cookie = `${name}=; Max-Age=-99999999; path=/`;
    } catch {
        console.error(`Failed to delete cookie with name: ${name}`);
    }
};      

