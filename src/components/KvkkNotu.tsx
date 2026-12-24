import { Link } from "react-router-dom";

/** Kişisel veri toplayan formların gönder düğmesinin altındaki aydınlatma satırı. */
const KvkkNotu = () => (
  <p className="text-xs text-txt-2 text-center mt-2">
    Bilgilerinizin nasıl işlendiğini{" "}
    <Link to="/kvkk" target="_blank" className="underline hover:text-primary">KVKK Aydınlatma Metni</Link>
    'nde okuyabilirsiniz.
  </p>
);

export default KvkkNotu;
