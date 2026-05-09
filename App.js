import { useEffect, useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const symbols = ["🍎", "🍌", "🍇", "🍒", "🍉", "🥝", "🍍", "🍑"];

const generateCards = () => {
  const doubled = [...symbols, ...symbols];

  return doubled
    .sort(() => Math.random() - 0.5)
    .map((value, index) => ({
      id: index,
      value,
      flipped: false,
      matched: false,
      seen: false,
    }));
};

export default function App() {
  const [cards, setCards] = useState(generateCards());
  const [selected, setSelected] = useState([]);
  const [score, setScore] = useState(0);
  const [disabled, setDisabled] = useState(false);

  const resetGame = () => {
    setCards(generateCards());
    setSelected([]);
    setScore(0);
    setDisabled(false);
  };

  const handlePress = (card) => {
    if (disabled || card.flipped || card.matched || selected.length === 2)
      return;

    // penalty if seen before
    if (card.seen && !card.matched) {
      setScore((s) => s - 1);
    }

    const updated = cards.map((c) =>
      c.id === card.id
        ? { ...c, flipped: true, seen: true }
        : c
    );

    setCards(updated);
    setSelected((prev) => [...prev, card]);
  };

  useEffect(() => {
    if (selected.length !== 2) return;

    setDisabled(true);

    const [first, second] = selected;

    if (first.value === second.value) {
      setTimeout(() => {
        const updated = cards.map((c) =>
          c.value === first.value
            ? { ...c, matched: true }
            : c
        );

        setCards(updated);
        setScore((s) => s + 20);
        setSelected([]);
        setDisabled(false);
      }, 600);
    } else {
      setTimeout(() => {
        const updated = cards.map((c) =>
          c.id === first.id || c.id === second.id
            ? { ...c, flipped: false }
            : c
        );

        setCards(updated);
        setSelected([]);
        setDisabled(false);
      }, 900);
    }
  }, [selected]);

  const allMatched = cards.every((c) => c.matched);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Memory Game 🎮</Text>
      <Text style={styles.score}>Score: {score}</Text>

      <View style={styles.grid}>
        {cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            style={[
              styles.card,
              card.flipped || card.matched
                ? styles.cardOpen
                : styles.cardClosed,
            ]}
            onPress={() => handlePress(card)}
            disabled={disabled}
          >
            <Text style={styles.text}>
              {card.flipped || card.matched ? card.value : "?"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {allMatched && (
        <View style={styles.winBox}>
          <Text style={styles.winText}>🎉 You Win!</Text>
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={resetGame}>
        <Text style={styles.buttonText}>Restart Game</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  score: {
    fontSize: 18,
    marginVertical: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: 320,
    justifyContent: "center",
  },
  card: {
    width: 70,
    height: 70,
    margin: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  cardClosed: {
    backgroundColor: "#ccc",
  },
  cardOpen: {
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 30,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#1e5be0",
    padding: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  winBox: {
    marginTop: 15,
    padding: 10,
    backgroundColor: "#d4edda",
    borderRadius: 10,
  },
  winText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2e7d32",
  },
});