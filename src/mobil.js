// Oyun ile iPhone arasındaki köprü. Oyun (index.html) buradaki üç işlevi window.veriMobil üzerinden çağırır.
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { LocalNotifications } from '@capacitor/local-notifications';

const granted = p => p.display === 'granted';
let last = Promise.resolve();

window.veriMobil = {
  // Bildirim izni ister. iPhone bu soruyu yalnızca bir kez gösterir.
  async allow() {
    try { return granted(await LocalNotifications.requestPermissions()); } catch { return false; }
  },

  // Eski planı siler, yenisini kurar. Çağrılar birbirinin önüne geçmesin diye sıraya girer.
  schedule(list) {
    last = last.then(async () => {
      const { notifications } = await LocalNotifications.getPending();
      if (notifications.length) await LocalNotifications.cancel({ notifications: notifications.map(({ id }) => ({ id })) });
      if (!list.length || !granted(await LocalNotifications.checkPermissions())) return;
      await LocalNotifications.schedule({
        notifications: list.map(({ id, title, body, at }) => ({ id, title, body, schedule: { at } })),
      });
    }).catch(e => console.warn('Bildirimler planlanamadı', e));
    return last;
  },

  buzz(kind) {
    const go = kind === 'hata' ? Haptics.notification({ type: NotificationType.Error })
      : Haptics.impact({ style: kind === 'orta' ? ImpactStyle.Medium : ImpactStyle.Light });
    go.catch(() => {});
  },
};
