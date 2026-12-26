const settings = require('../settings');
const channelInfo = {
    contextInfo: {
        forwardingScore: 1,
        isForwarded: true,
        ...(settings.newsletterJid ? { forwardedNewsletterMessageInfo: { newsletterJid: settings.newsletterJid, newsletterName: 'Hecker', serverMessageId: -1 } } : {})
    }
};

module.exports = {
    channelInfo: channelInfo
};
