function isValidUrl(url) {
      try {
        new URL(`${process.envMEDIA_URL}${url}`);
        return true;
      } catch (error) {
        return false;
      }
    }
export default isValidUrl;