import React from "react";
import {View,Text,FlatList,TextInput,StyleSheet,TouchableOpacity,ActivityIndicator,} from "react-native";

import { usePosts } from "./usePosts";

const PostsScreen = () => {
  const {posts,loading,refreshing,searchText,setSearchText,loadMore,refreshList} = usePosts();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Danh Sách Bài Viết</Text>

      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm bài viết..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        refreshing={refreshing}
        onRefresh={refreshList}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </TouchableOpacity>
        )}
        ListFooterComponent={
          loading ? <ActivityIndicator style={{ marginVertical: 10 }} /> : null
        }
      />
    </View>
  );
};

export default PostsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#F7F7F7",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
  },
  search: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "white",
  },
  item: {
    padding: 15,
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
  },
  body: {
    fontSize: 14,
    color: "#555",
  },
});
