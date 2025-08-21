import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Keyboard,
} from "react-native";
import axios from "axios";

const API_KEY = "53eb7aee5add44dd8f50eeb910c47d38";

const categories = ["General", "Business", "Entertainment", "Health", "Science", "Sports", "Technology"];

export default function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("General");
  const [keyword, setKeyword] = useState("");

  const fetchNews = async (cat = category, searchKeyword = "") => {
    try {
      setLoading(true);
      setError("");
      Keyboard.dismiss();

      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${cat.toLowerCase()}&q=${searchKeyword}&pageSize=20&apiKey=${API_KEY}`;
      const response = await axios.get(url);
      setArticles(response.data.articles);
      if (response.data.articles.length === 0) setError("No articles found");
    } catch (err) {
      setError("Error fetching news. Try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [category]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.urlToImage ? (
        <Image source={{ uri: item.urlToImage }} style={styles.image} />
      ) : (
        <View style={styles.noImage}>
          <Text style={{ color: "#666" }}>No Image</Text>
        </View>
      )}
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={3}>
          {item.description || "No description available"}
        </Text>
        {item.source.name && <Text style={styles.source}>Source: {item.source.name}</Text>}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🌐 Global News</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryButton, category === cat && styles.categorySelected]}
            onPress={() => setCategory(cat)}
          >
            <Text style={[styles.categoryText, category === cat && styles.categoryTextSelected]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search keyword..."
          value={keyword}
          onChangeText={setKeyword}
        />
        <TouchableOpacity style={styles.searchButton} onPress={() => fetchNews(category, keyword)}>
          <Text style={styles.searchText}>Search</Text>
        </TouchableOpacity>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading ? <ActivityIndicator size="large" color="#3498db" /> : null}

      <FlatList
        data={articles}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 10 },
  header: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 10, color: "#2c3e50" },
  categoryContainer: { flexDirection: "row", marginBottom: 10 },
  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#e0e0e0",
    marginRight: 10,
  },
  categorySelected: { backgroundColor: "#3498db" },
  categoryText: { color: "#555", fontWeight: "600" },
  categoryTextSelected: { color: "#fff" },
  searchContainer: { flexDirection: "row", marginBottom: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: "#3498db",
    paddingHorizontal: 15,
    justifyContent: "center",
    borderRadius: 10,
    marginLeft: 5,
  },
  searchText: { color: "#fff", fontWeight: "bold" },
  error: { color: "red", textAlign: "center", marginBottom: 10 },
  card: { backgroundColor: "#fff", borderRadius: 12, marginBottom: 15, overflow: "hidden", elevation: 3 },
  image: { width: "100%", height: 200 },
  noImage: { width: "100%", height: 200, backgroundColor: "#eee", justifyContent: "center", alignItems: "center" },
  cardContent: { padding: 12 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  description: { fontSize: 14, color: "#555" },
  source: { fontSize: 12, color: "#999", marginTop: 5 },
});
