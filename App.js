import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import maigreurImg from "./assets/maigre.png";
import normalImg from "./assets/normal.png";
import surpoidsImg from "./assets/surpoids.png";
import obeseModereeImg from "./assets/obese.png";
import obeseSevereImg from "./assets/t_obese.png";


const NumericKeyboard = ({ onKeyPress, onOk }) => {
  const keys = [
    ['1','2','3'],
    ['4','5','6'],
    ['7','8','9'],
    [',','0','.'],
  ];

  return (
    <View style={styles.keyboardContainer}>
      <View style={styles.keysGrid}>
        {keys.map((row, i) => (
          <View key={i} style={styles.keyRow}>
            {row.map(k => (
              <TouchableOpacity
                key={k}
                style={styles.key}
                onPress={() => onKeyPress(k)}
              >
                <Text style={styles.keyText}>{k}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>

      <View style={styles.sideKeys}>
        <TouchableOpacity
          style={styles.sideKey}
          onPress={() => onKeyPress('back')}
        >
          <Text style={styles.keyText}>⌫</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.sideKey, styles.okKey]}
          onPress={onOk}
        >
          <Text style={styles.okText}>✓</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


export default function App() {
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [resultat, setResultat] = useState(null);
  const [focusedField, setFocusedField] = useState(null);

  const calculerIMC = () => {
    const p = parseFloat(poids.toString().replace(',', '.'));
    const tcm = parseFloat(taille.toString().replace(',', '.'));

    if (!p || !tcm) {
      setResultat({ texte: "Veuillez entrer un poids et une taille valides." });
      return;
    }

    const tm = tcm / 100.0;
    if (tm <= 0) {
      setResultat({ texte: "Taille invalide" });
      return;
    }

    const imc = p / (tm * tm);
    const formatted = imc.toFixed(2).replace('.', ',');

    let image = null;

    if (imc < 18.5) {
      image = maigreurImg;
    } else if (imc < 25) {
      image = normalImg;
    } else if (imc < 30) {
      image = surpoidsImg;
    } else if (imc < 40) {
      image = obeseModereeImg;
    } else {
      image = obeseSevereImg;
    }

    setResultat({
      texte: `Votre IMC est: ${formatted}`,
      image
    });
  };

  
  const handleKeyPress = (key) => {
    if (!focusedField) return;

    const current = focusedField === 'poids' ? poids : taille;


    if (key === 'back') {
      const newValue = current.slice(0, -1);
      focusedField === 'poids' ? setPoids(newValue) : setTaille(newValue);
      return;
    }

   
    const newValue = current + key;
    focusedField === 'poids' ? setPoids(newValue) : setTaille(newValue);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={{ flex: 1 }}>
          <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.title}>IMC For II-Master BDCC 1</Text>

            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.label}>Poids</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Entrez votre poids"
                  value={poids}
                  onFocus={() => setFocusedField('poids')}
                  showSoftInputOnFocus={false} 
                  keyboardType={
                    Platform.OS === 'ios' ? 'decimal-pad' : 'numeric'
                  }
                  returnKeyType="done"
                />
                <Text style={styles.unit}>Kg</Text>
              </View>

              <View style={[styles.row, { marginTop: 18 }]}>
                <Text style={styles.label}>Taille</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Entrez votre taille"
                  value={taille}
                  onFocus={() => setFocusedField('taille')}
                  showSoftInputOnFocus={false} 
                  keyboardType={
                    Platform.OS === 'ios' ? 'decimal-pad' : 'numeric'
                  }
                  returnKeyType="done"
                />
                <Text style={styles.unit}>Cm</Text>
              </View>

              <TouchableOpacity
                style={styles.button}
                onPress={calculerIMC}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>Calculer IMC</Text>
              </TouchableOpacity>

              {resultat && (
                <>
                  <Text style={styles.resultLabel}>{resultat.texte}</Text>

                  {resultat.categorie && (
                    <Text style={styles.resultText}>{resultat.categorie}</Text>
                  )}

                  {resultat.image && (
                    <View style={styles.imageWrap}>
                      <Image
                        source={resultat.image}
                        style={{ width: 120, height: 120 }}
                        resizeMode="contain"
                      />
                    </View>
                  )}
                </>
              )}
            </View>
          </ScrollView>

          
          {focusedField && (
            <NumericKeyboard
              onKeyPress={handleKeyPress}
              onOk={() => {
                setFocusedField(null);
                
              }}
            />
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: {
    flexGrow: 1,
    backgroundColor: '#F9F4F7',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 6,
    marginBottom: 18,
    color: '#2E2438',
    textAlign: 'center',
  },
  card: {
    width: '100%',
    alignItems: 'stretch',
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    width: 70,
    fontSize: 16,
    fontWeight: '700',
    color: '#2E2438',
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#C9C2CE',
    paddingVertical: 6,
    fontSize: 16,
    color: '#3a2b4d',
    textAlign: 'center',
  },
  unit: {
    width: 34,
    textAlign: 'left',
    fontSize: 15,
    color: '#2E2438',
  },
  button: {
    backgroundColor: '#6D4AA6',
    alignSelf: 'center',
    marginTop: 18,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    minWidth: 200,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 16,
  },
  resultLabel: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '600',
    color: '#2E2438',
    textAlign: 'center',
  },
  resultText: {
    marginTop: 6,
    fontSize: 14,
    color: '#6D4AA6',
    textAlign: 'center',
  },
  imageWrap: {
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },


  keyboardContainer: {
    flexDirection: 'row',
    backgroundColor: '#eee',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  keysGrid: {
    flex: 1,
  },
  keyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  key: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyText: {
    fontSize: 20,
  },
  sideKeys: {
    justifyContent: 'space-between',
    marginLeft: 8,
  },
  sideKey: {
    width: 50,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  okKey: {
    backgroundColor: '#4A90E2',
  },
  okText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
  },
});