// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./Verse.css";

const Verse = () => {
  return (
    <section className="verse-section">
      <div className="container">
        <motion.div
          className="verse-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="verse-icon">📖</div>
          <div className="verse-arabic">
            <p>
              "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا
              لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ
              إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ"
            </p>
          </div>
          <div className="verse-transliteration">
            <p>
              Wa min āyātihi an khalaqa lakum min anfusikum azwājan litaskunū
              ilayhā wa jaʿala baynakum mawaddatan wa raḥmah. Inna fī dhālika
              la-āyātin liqawmin yatafakkarūn.
            </p>
          </div>
          <div className="verse-translation">
            <p>
              "And of His signs is that He created for you from yourselves mates
              that you may find tranquillity in them; and He placed between you
              affection and mercy. Indeed, in that are signs for a people who
              give thought."
            </p>
            <cite>(Surah Ar-Rum 30:21)</cite>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Verse;
