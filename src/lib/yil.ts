/**
 * Başlıklarda, açıklamalarda ve fiyat cümlelerinde görünen yıl. Yıl geçişinde yalnızca bu satır değişir.
 * Önce fiyatları ve döküm tarifelerini güncelle, sonra yılı değiştir.
 * Belediye tarifesi yılı, kaynak ve "güncelleme" tarihleri gerçek bilgidir; buraya bağlanmaz.
 */
export const FIYAT_YILI: number = 2026;

const BULUNMA_EKI = ["da", "de", "de", "te", "te", "te", "da", "de", "de", "da"];

/** "2026'da", "2027'de" */
export const FIYAT_YILINDA = `${FIYAT_YILI}'${BULUNMA_EKI[FIYAT_YILI % 10]}`;
