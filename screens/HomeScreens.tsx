import { StyleSheet, Text, View, ActivityIndicator } from "react-native"
import React, { useEffect, useState } from "react"

const HomeScreens = () => {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (data !== null) return;
    setIsLoading(true);
    fetch("http://localhost:3000/") // Example URL
      .then(response => response.json())
      .then(json => {
        setIsLoading(false);
        setData(json)
      })
      .catch(error => {
        console.error(error)
        setIsLoading(false);
      });
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        data && <Text>{data.message}</Text>
      )}
    </View>
  )
}

export default HomeScreens

const styles = StyleSheet.create({
    container: {
        flex:1,
        alignItems: "center",
        justifyContent: "center",
        margin: 10,
    }
})