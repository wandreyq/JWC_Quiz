import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Pentru iconița de setări

export default function App() {
  // Aici ținem minte ce a ales utilizatorul (exact ca în schița ta)
  const [categorie, setCategorie] = useState('Pasari'); // Păsări e selectat by default
  const [dificultate, setDificultate] = useState('Usor'); // Ușor e selectat by default

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* BARA DE SUS (Logo + Setări) */}
        <View style={styles.header}>
          <Image 
            source={require('./assets/logo_JWC.png')} 
            style={styles.logoMic} 
            resizeMode="contain"
          />
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={28} color="#5C4A3D" />
          </TouchableOpacity>
        </View>

        {/* SECȚIUNEA 1: CATEGORIE */}
        <View style={styles.titluSectiuneContainer}>
          <View style={styles.linie} />
          <Text style={styles.titluSectiune}>CATEGORIE</Text>
          <View style={styles.linie} />
        </View>

        {/* Cărțile pentru Categorii */}
        <View style={styles.randCategorii}>
          
          {/* Card Păsări */}
          <TouchableOpacity 
            style={[styles.cardCategorie, categorie === 'Pasari' && styles.cardSelectat]}
            onPress={() => setCategorie('Pasari')}
          >
            <View style={styles.locPoza}><Text style={styles.textPoza}>POZA</Text></View>
            <View style={styles.zonaTextCard}><Text style={styles.textCard}>Păsări</Text></View>
          </TouchableOpacity>

          {/* Card Insecte */}
          <TouchableOpacity 
            style={[styles.cardCategorie, categorie === 'Insecte' && styles.cardSelectat]}
            onPress={() => setCategorie('Insecte')}
          >
            <View style={styles.locPoza}><Text style={styles.textPoza}>POZA</Text></View>
            <View style={styles.zonaTextCard}><Text style={styles.textCard}>Insecte</Text></View>
          </TouchableOpacity>

          {/* Card Herpeto */}
          <TouchableOpacity 
            style={[styles.cardCategorie, categorie === 'Herpeto' && styles.cardSelectat]}
            onPress={() => setCategorie('Herpeto')}
          >
            <View style={styles.locPoza}><Text style={styles.textPoza}>POZA</Text></View>
            <View style={styles.zonaTextCard}><Text style={styles.textCard}>Herpeto</Text></View>
          </TouchableOpacity>

        </View>

        {/* SECȚIUNEA 2: DIFICULTATE */}
        <View style={styles.titluSectiuneContainer}>
          <View style={styles.linie} />
          <Text style={styles.titluSectiune}>DIFICULTATE</Text>
          <View style={styles.linie} />
        </View>

        {/* Butoanele pentru Dificultate */}
        <View style={styles.randDificultate}>
          <TouchableOpacity 
            style={[styles.butonDificultate, dificultate === 'Usor' && styles.butonSelectat]}
            onPress={() => setDificultate('Usor')}
          >
            <Text style={styles.textButonDificultate}>UȘOR</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.butonDificultate, dificultate === 'Mediu' && styles.butonSelectat]}
            onPress={() => setDificultate('Mediu')}
          >
            <Text style={styles.textButonDificultate}>MEDIU</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.butonDificultate, dificultate === 'Greu' && styles.butonSelectat]}
            onPress={() => setDificultate('Greu')}
          >
            <Text style={styles.textButonDificultate}>GREU</Text>
          </TouchableOpacity>
        </View>

        {/* SPATIU GOL PENTRU A IMPINGE BUTONUL DE START JOS */}
        <View style={{ flex: 1 }} />

        {/* BUTONUL DE START */}
        <TouchableOpacity style={styles.butonStart}>
          <Text style={styles.textStart}>START QUIZ</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

// STILURILE (Design-ul)
const culori = {
  fundal: '#FAF6F0', // Cremul din fundal
  text: '#5C4A3D',   // Maro închis
  accent: '#F4B46C', // Portocaliul pentru selecție (din logo)
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: culori.fundal,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  logoMic: {
    width: 150, // Am făcut logo-ul mai mic ca să încapă în colț
    height: 50,
  },
  titluSectiuneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },
  linie: {
    flex: 1,
    height: 1,
    backgroundColor: '#D1C4B7', // O culoare mai ștearsă pentru linie
  },
  titluSectiune: {
    marginHorizontal: 15,
    fontSize: 16,
    fontWeight: 'bold',
    color: culori.text,
    letterSpacing: 1,
  },
  randCategorii: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 140, // Înălțimea cărților
  },
  cardCategorie: {
    flex: 1, // Se împart în mod egal
    marginHorizontal: 5,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: culori.text,
    overflow: 'hidden', // Tăiem colțurile pozei dacă iese din chenar
  },
  cardSelectat: {
    borderColor: culori.accent,
    borderWidth: 2, // Contur mai gros și portocaliu când e selectat
    transform: [{ scale: 1.02 }], // Îl face FOARTE puțin mai mare ca efect 3D
  },
  locPoza: {
    flex: 3, // Ocupă 3/4 din card
    backgroundColor: '#EBEBEB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textPoza: {
    color: '#A9A9A9',
    fontWeight: 'bold',
    transform: [{ rotate: '-15deg' }], // Text înclinat ca în schița ta :)
  },
  zonaTextCard: {
    flex: 1, // Ocupă 1/4 din card (partea de jos)
    borderTopWidth: 1,
    borderColor: culori.text,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  textCard: {
    color: culori.text,
    fontWeight: 'bold',
    fontSize: 12,
  },
  randDificultate: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  butonDificultate: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20, // Formă de pilulă
    borderWidth: 1,
    borderColor: culori.text,
    backgroundColor: '#FFFFFF',
  },
  butonSelectat: {
    borderColor: culori.accent,
    borderWidth: 2,
    backgroundColor: '#FFF9F2', // O tentă foarte ușoară de portocaliu pe fundal
  },
  textButonDificultate: {
    color: culori.text,
    fontWeight: 'bold',
  },
  butonStart: {
    alignSelf: 'center',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: culori.text,
    backgroundColor: '#FFFFFF', // L-am lăsat alb cu contur, exact ca în schiță
  },
  textStart: {
    color: culori.text,
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  }
});