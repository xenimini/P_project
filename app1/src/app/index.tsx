import { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, addAnimal, removeAnimal, resetGame, RootState } from '../store';

const { width, height } = Dimensions.get('window');

function Game() {
  const dispatch = useDispatch();
  const { score, animals, gameOver } = useSelector((state: RootState) => state.game);

  useEffect(() => {
    if (gameOver) return;

    const interval = setInterval(() => {
      const isPanda = Math.random() < 0.25;
      dispatch(
        addAnimal({
          id: Date.now().toString(),
          type: isPanda ? 'panda' : 'other',
          x: Math.random() * (width - 80),
          y: Math.random() * (height - 200) + 100,
        })
      );
    }, 1200);

    return () => clearInterval(interval);
  }, [gameOver]);

  if (gameOver) {
    return (
      <View style={styles.center}>
        <Text style={styles.gameOver}>Game Over</Text>
        <Text style={styles.score}>Счёт: {score}</Text>
        <TouchableOpacity style={styles.button} onPress={() => dispatch(resetGame())}>
          <Text style={styles.buttonText}>Играть снова</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.score}>Счёт: {score}</Text>
      <Text style={styles.hint}>Тапай животных, но не панд!</Text>

      {animals.map((animal) => (
        <TouchableOpacity
          key={animal.id}
          style={[styles.animal, { left: animal.x, top: animal.y }]}
          onPress={() => dispatch(removeAnimal(animal.id))}
        >
          <Text style={styles.animalText}>{animal.type === 'panda' ? '🐼' : '🐰'}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function Index() {
  return (
    <Provider store={store}>
      <Game />
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#87CEEB',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333',
  },
  score: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50,
    color: '#fff',
    backgroundColor: '#0008',
    padding: 10,
  },
  hint: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 16,
    marginBottom: 10,
  },
  animal: {
    position: 'absolute',
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animalText: {
    fontSize: 50,
  },
  gameOver: {
    fontSize: 40,
    color: '#ff3b30',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});