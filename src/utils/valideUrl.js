function isValidUrl(url) {
      try {
        if (!url.contains("/media/")){
          return false
        }
        new URL(`${process.envMEDIA_URL}${url}`);
        return true;
      } catch (error) {
        return false;
      }
    }
export default isValidUrl;