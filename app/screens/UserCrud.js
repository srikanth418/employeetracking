import React, { useEffect, useState } from "react";
import { Button, FlatList, Text, TextInput, View } from "react-native";
import { addUser, deleteUser, getUsers } from "./firestore";

export default function UserCrud() {
  const [users, setUsers] = useState({name:""});

  // Load users from Firestore
  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  // Add sample user
  const handleAddUser = async () => {
    console.log(users);
    await addUser(users);
    loadUsers();
  };

  // Delete user
  const handleDeleteUser = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20, marginTop: 50 ,backgroundColor:"white"}}>
      <Button title="Add User" onPress={handleAddUser} />
      <Button title="Load User" onPress={loadUsers} />
      <TextInput  value={users.name} onChangeText={(e)=>setUsers({...users,name:e})} style={{height:"10px",borderBottomWidth:2,color:"black"}}/>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              padding: 10,
              borderBottomWidth: 1,
            }}
          >
            <Text>{item.name} </Text>
            <Button title="Delete" onPress={() => handleDeleteUser(item.id)} />
          </View>
        )}
      />
    </View>
  );
}
