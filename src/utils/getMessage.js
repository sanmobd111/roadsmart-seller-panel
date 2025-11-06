export const getMessage = (message) => {
  if (typeof message === 'string') {
    return message;
  } else if (typeof message === 'object') {
    const keys = Object.keys(message);
    if (keys.length === 1) {
      return message[keys[0]];
    }
  } else {
    return 'Something went wrong';
  }
};
