// ...existing code...
import React, { useState } from 'react';
import { Dimensions, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';

// const bannerAdSize = BannerAdSize.FULL_BANNER;
// const adUnitId = TestIds.BANNER;
const emptyBoard = (): (null | 'X' | 'O')[] => Array(9).fill(null);

const { width } = Dimensions.get('window');
const BOARD_SIZE = Math.min(width - 40, 320); // máximo 320, com margem
const CELL_SIZE = BOARD_SIZE / 3 - 6; // 3 células por linha, com margem

const checkWinner = (board: (null | 'X' | 'O')[]): 'X' | 'O' | null => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (let line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] as 'X' | 'O';
    }
  }
  return null;
};

const JogoDaVelha = () => {
  const [board, setBoard] = useState<(null | 'X' | 'O')[]>(emptyBoard());
  const [xIsNext, setXIsNext] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalMsg, setModalMsg] = useState('');
  const winner = checkWinner(board);

  const handlePress = (index: number) => {
    if (board[index] || winner) return;
    const newBoard = board.slice();
    newBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);
    setXIsNext(!xIsNext);

    const vencedor = checkWinner(newBoard);
    if (vencedor) {
      setModalMsg(vencedor);
      setShowModal(true);
    } else if (newBoard.every(cell => cell)) {
      setModalMsg('Empate!');
      setShowModal(true);
    }
  };

  const resetGame = () => {
    setBoard(emptyBoard());
    setXIsNext(true);
    setShowModal(false);
    setModalMsg('');
  };

  return (
    <View style={styles.container}>
      {/* <BannerAd
        unitId={TestIds.BANNER}
        size={bannerAdSize}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
        onAdFailedToLoad={error => console.log('AdMob error:', error)}
      /> */}
      <Text style={styles.titulo}>Jogo da Velha</Text>
      <View style={styles.infoBox}>
        <Text style={[
          styles.info,
          { color: xIsNext ? '#007AFF' : '#FF2D55', fontWeight: 'bold' }
        ]}>
          {winner
            ? `Vencedor: ${winner}`
            : board.every(cell => cell)
              ? 'Empate!'
              : `Vez de: ${xIsNext ? 'X' : 'O'}`}
        </Text>
      </View>
      <View style={[styles.board, { width: BOARD_SIZE, height: BOARD_SIZE }]}>
        {board.map((cell, idx) => (
          <TouchableOpacity
            key={idx}
            style={[
              styles.cell,
              { width: CELL_SIZE, height: CELL_SIZE },
              cell === 'X' && styles.cellX,
              cell === 'O' && styles.cellO,
            ]}
            activeOpacity={0.7}
            onPress={() => handlePress(idx)}
          >
            <Text style={[
              styles.cellText,
              cell === 'X' ? { color: '#007AFF' } : cell === 'O' ? { color: '#FF2D55' } : {}
            ]}>
              {cell}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.botao} onPress={resetGame}>
        <Text style={styles.textoBotao}>🔄 Reiniciar</Text>
      </TouchableOpacity>

      <Modal visible={showModal} transparent animationType="fade" onRequestClose={resetGame}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            {modalMsg !== "Empate!" &&
              <Text style={styles.modalText}>!!! VENCEDOR !!!</Text>
            }
            <Text style={[
              styles.cellText,
              modalMsg === 'X' ? { color: '#007AFF', fontSize: 80 } :
              modalMsg === 'O' ? { color: '#FF2D55', fontSize: 80 } : {}
            ]}>{modalMsg}</Text>

            <TouchableOpacity style={styles.modalBtn} onPress={resetGame}>
              <Text style={styles.modalBtnText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e9eef6',
    padding: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 18,
    color: '#222',
    letterSpacing: 1,
  },
  infoBox: {
    marginBottom: 16,
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  info: {
    fontSize: 20,
    textAlign: 'center',
  },
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#007AFF',
    elevation: 6,
    shadowColor: '#007AFF',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  cell: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    margin: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  cellX: {
    backgroundColor: '#e6f0ff',
  },
  cellO: {
    backgroundColor: '#ffe6ec',
  },
  cellText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#888',
  },
  botao: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
    elevation: 3,
    shadowColor: '#007AFF',
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  textoBotao: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: 24,
    width: '80%',
    borderRadius: 12,
    alignItems: 'center',
    elevation: 6,
    gap: 20,
    shadowColor: '#000',
    shadowOpacity: 0.20,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  modalText: {
    fontSize: 30,
    marginBottom: 16,
    color: '#05a359ff',
    textAlign: 'center',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  modalBtn: {
    width: 200,
    marginTop: 16,
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  modalBtnText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
// ...existing code...
export default JogoDaVelha;