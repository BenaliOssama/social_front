const throttle = (funcs, delay) => {
    let lastexecute = null;
    return (...args) => {
        let now = new Date();
        if (now - lastexecute >= delay) {
            funcs(...args)
            lastexecute = now
        }
    }
}

export { throttle };
