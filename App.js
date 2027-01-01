import React, { useState } from "react";
import {
  SafeAreaView, View, Text, ScrollView, Pressable,
  StyleSheet, TextInput, Platform
} from "react-native";
import * as Speech from "expo-speech";
import { StatusBar } from "expo-status-bar";

const C = {
  bg: "#071426", panel: "#102A49", panel2: "#173B63",
  blue: "#4BA3FF", cyan: "#8BD9FF", gold: "#FFD56A",
  white: "#F5F8FF", muted: "#B9CBE0", green: "#75D6A1"
};

const lessons = [
  { word: "hello", meaning: "你好", example: "Hello, Zero!" },
  { word: "apple", meaning: "苹果", example: "I like apples." },
  { word: "star", meaning: "星星", example: "Look at the star." },
  { word: "friend", meaning: "朋友", example: "You are my friend." },
  { word: "hero", meaning: "英雄", example: "I am a little hero." }
];

function speak(text, rate = 0.78) {
  Speech.stop();
  Speech.speak(text, { language: "en-US", rate, pitch: 1.0 });
}

function Button({ title, onPress, secondary = false }) {
  return (
    <Pressable onPress={onPress} style={[styles.button, secondary && styles.buttonSecondary]}>
      <Text style={[styles.buttonText, secondary && styles.buttonTextSecondary]}>{title}</Text>
    </Pressable>
  );
}

function HeroPanel({ message }) {
  return (
    <View style={styles.heroPanel}>
      <View style={styles.orbit}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroSymbol}>Z</Text>
        </View>
      </View>
      <Text style={styles.heroTitle}>ZERO TRAINING ACADEMY</Text>
      <Text style={styles.heroMessage}>{message}</Text>
      <Text style={styles.smallNote}>角色形象为开发占位设计，正式赛罗模型需取得授权后接入。</Text>
    </View>
  );
}

export default function App() {
  const [tab, setTab] = useState("home");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [message, setMessage] = useState("Hello, little hero! Ready for today's mission?");
  const [childName, setChildName] = useState("");
  const [quizDone, setQuizDone] = useState(false);

  const current = lessons[lessonIndex];

  function answer(isCorrect) {
    if (isCorrect && !quizDone) {
      setStars(v => v + 1);
      setQuizDone(true);
      setMessage("Excellent! You are a brave little hero!");
      speak("Excellent! You are a brave little hero!");
    } else if (!isCorrect) {
      setMessage("Good try! Let's try one more time.");
      speak("Good try! Let's try one more time.");
    } else {
      setMessage("Mission complete! Great work!");
      speak("Mission complete! Great work!");
    }
  }

  function nextLesson() {
    setLessonIndex(v => (v + 1) % lessons.length);
    setMessage("New word unlocked. Listen and repeat!");
  }

  const tabs = [
    ["home", "基地"], ["words", "单词"], ["quiz", "挑战"], ["parent", "家长"]
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>ZERO ENGLISH</Text>
          <Text style={styles.brandSub}>赛罗英语训练营 · 儿童英语启蒙</Text>
        </View>
        <View style={styles.starPill}><Text style={styles.starText}>★ {stars}</Text></View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {tab === "home" && <>
          <HeroPanel message={message} />
          <Text style={styles.sectionTitle}>今日训练任务</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🚀 单词星球</Text>
            <Text style={styles.cardBody}>听发音、看中文、学习 5 个基础单词。</Text>
            <Button title="开始单词训练" onPress={() => setTab("words")} />
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>⚡ 英语挑战</Text>
            <Text style={styles.cardBody}>完成小测验，赢得训练星星。</Text>
            <Button title="进入挑战" onPress={() => { setQuizDone(false); setTab("quiz"); }} />
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🎧 今日口语</Text>
            <Text style={styles.cardBody}>跟读一句：My name is {childName || "..." }.</Text>
            <Button title="播放口语示范" secondary onPress={() => speak("My name is " + (childName || "Zero") + ". Nice to meet you!")} />
          </View>
        </>}

        {tab === "words" && <View style={styles.card}>
          <Text style={styles.eyebrow}>WORD MISSION · {lessonIndex + 1}/{lessons.length}</Text>
          <Text style={styles.word}>{current.word}</Text>
          <Text style={styles.meaning}>{current.meaning}</Text>
          <View style={styles.exampleBox}><Text style={styles.example}>{current.example}</Text></View>
          <Button title="🔊 听英语发音" onPress={() => speak(current.word)} />
          <Button title="听例句" secondary onPress={() => speak(current.example)} />
          <Button title="下一个单词 →" onPress={nextLesson} />
          <Text style={styles.cardBody}>{message}</Text>
        </View>}

        {tab === "quiz" && <View style={styles.card}>
          <Text style={styles.eyebrow}>HERO QUIZ · 英雄挑战</Text>
          <Text style={styles.cardTitle}>What does “apple” mean?</Text>
          <Text style={styles.cardBody}>“Apple” 是什么意思？</Text>
          {["苹果", "星星", "朋友"].map((option, i) => (
            <Pressable key={option} onPress={() => answer(i === 0)} style={styles.option}>
              <Text style={styles.optionText}>{option}</Text>
            </Pressable>
          ))}
          <Text style={styles.feedback}>{message}</Text>
          {quizDone && <Button title="再挑战一次" onPress={() => { setQuizDone(false); setMessage("Ready for another question!"); }} />}
        </View>}

        {tab === "parent" && <View style={styles.card}>
          <Text style={styles.eyebrow}>PARENT ZONE</Text>
          <Text style={styles.cardTitle}>家长学习中心</Text>
          <Text style={styles.cardBody}>填写孩子的称呼，用于个性化口语练习。</Text>
          <TextInput
            value={childName}
            onChangeText={setChildName}
            placeholder="孩子的英文名或昵称"
            placeholderTextColor={C.muted}
            style={styles.input}
          />
          <Text style={styles.stat}>已获得训练星星：{stars} ★</Text>
          <Text style={styles.cardBody}>本版本为本地交互原型，学习数据暂存在运行期间；持久化、家长验证和儿童隐私控制将在后续版本加入。</Text>
          <Button title="播放欢迎语" onPress={() => speak("Welcome to Zero English. Let's learn together!")} />
        </View>}
      </ScrollView>

      <View style={styles.nav}>
        {tabs.map(([id, label]) => (
          <Pressable key={id} onPress={() => setTab(id)} style={styles.navItem}>
            <Text style={[styles.navLabel, tab === id && styles.navActive]}>{label}</Text>
            {tab === id && <View style={styles.navDot} />}
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { color: C.gold, fontSize: 21, fontWeight: "900", letterSpacing: 1.4 },
  brandSub: { color: C.muted, fontSize: 11, marginTop: 4 },
  starPill: { backgroundColor: C.panel2, borderRadius: 20, paddingHorizontal: 13, paddingVertical: 8 },
  starText: { color: C.gold, fontWeight: "800" },
  content: { padding: 16, paddingBottom: 28 },
  heroPanel: { backgroundColor: C.panel, borderRadius: 25, padding: 20, alignItems: "center", borderWidth: 1, borderColor: "#24517D" },
  orbit: { width: 142, height: 142, borderRadius: 71, borderWidth: 2, borderColor: C.blue, alignItems: "center", justifyContent: "center", marginBottom: 14 },
  heroBadge: { width: 102, height: 102, borderRadius: 51, backgroundColor: "#DCEBFA", borderWidth: 5, borderColor: C.blue, alignItems: "center", justifyContent: "center" },
  heroSymbol: { color: "#12345A", fontSize: 64, fontWeight: "900" },
  heroTitle: { color: C.gold, fontWeight: "900", letterSpacing: 1, fontSize: 14 },
  heroMessage: { color: C.white, textAlign: "center", fontSize: 16, lineHeight: 23, marginTop: 12 },
  smallNote: { color: C.muted, fontSize: 10, textAlign: "center", marginTop: 12 },
  sectionTitle: { color: C.white, fontSize: 20, fontWeight: "800", marginTop: 24, marginBottom: 12 },
  card: { backgroundColor: C.panel, borderRadius: 20, padding: 19, marginBottom: 14, borderWidth: 1, borderColor: "#1D4268" },
  cardTitle: { color: C.white, fontSize: 19, fontWeight: "800" },
  cardBody: { color: C.muted, fontSize: 14, lineHeight: 21, marginTop: 9 },
  button: { backgroundColor: C.blue, borderRadius: 14, padding: 14, alignItems: "center", marginTop: 13 },
  buttonSecondary: { backgroundColor: C.panel2, borderWidth: 1, borderColor: C.blue },
  buttonText: { color: "#06172A", fontSize: 15, fontWeight: "800" },
  buttonTextSecondary: { color: C.white },
  eyebrow: { color: C.cyan, fontWeight: "800", letterSpacing: 1, marginBottom: 14 },
  word: { color: C.gold, fontSize: 48, fontWeight: "900", textAlign: "center", marginTop: 18 },
  meaning: { color: C.white, fontSize: 24, textAlign: "center", marginVertical: 10 },
  exampleBox: { backgroundColor: C.panel2, padding: 15, borderRadius: 13, marginVertical: 12 },
  example: { color: C.cyan, textAlign: "center", fontSize: 17 },
  option: { backgroundColor: C.panel2, padding: 16, borderRadius: 13, marginTop: 11, borderWidth: 1, borderColor: "#2A5A88" },
  optionText: { color: C.white, textAlign: "center", fontSize: 17, fontWeight: "700" },
  feedback: { color: C.gold, fontSize: 15, textAlign: "center", marginTop: 18 },
  input: { backgroundColor: "#0A1D33", color: C.white, borderRadius: 12, padding: 14, marginTop: 14, borderWidth: 1, borderColor: "#2A5A88" },
  stat: { color: C.gold, fontSize: 18, fontWeight: "800", marginTop: 18 },
  nav: { flexDirection: "row", backgroundColor: C.panel, paddingTop: 12, paddingBottom: Platform.OS === "ios" ? 8 : 12, borderTopWidth: 1, borderTopColor: "#1D4268" },
  navItem: { flex: 1, alignItems: "center", paddingVertical: 5 },
  navLabel: { color: C.muted, fontSize: 13, fontWeight: "700" },
  navActive: { color: C.gold },
  navDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: C.gold, marginTop: 5 }
});