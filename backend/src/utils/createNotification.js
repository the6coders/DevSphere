import Notification from "../models/Notification.js";

/**
 * Fire-and-forget helper.
 * Returns a Promise — call with .catch(() => {}) for non-blocking use.
 * Silently skips self-notifications.
 */
const createNotification = ({ recipient, actor, type, post = null, comment = null, message }) => {
    if (recipient.toString() === actor.toString()) return Promise.resolve();

    return Notification.create({ recipient, actor, type, post, comment, message });
};

export default createNotification;
