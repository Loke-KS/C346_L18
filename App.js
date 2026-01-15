import React,{ useState, useEffect } from 'react';
import { FlatList, StatusBar, Text, TextInput, View, Image, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 15,
        marginLeft: 10,
        fontWeight: 'bold',
        textAlign: 'left',
        alignSelf: 'center',
    },
    imageStyle: {
        width: 100,
        height: 100,
        margin :10,
        borderWidth:2,
        borderRadius:10,
    }

})

let originalData = [];

const App = () => {
    const [myData, setMyData] = useState([]);

    useEffect(() => {
        const myurl = "https://onlineitemappwebservice.onrender.com/allitems"
        fetch(myurl)
            .then((response)=>{
                return response.json();
            })
            .then((myJson)=>{
                setMyData(myJson);
                originalData = myJson;
            });
    }, []);

    const FilterData = (text) => {
        text = text.toLowerCase();
        if(text != '') {
            let myFilteredData = originalData.filter((item) =>
                item.item_name.toLowerCase().includes(text));
            setMyData(myFilteredData);
        }
        else {
            setMyData(originalData);
        }
    }

    const renderItem = ({item, index}) => {
        return (
            <View style={{borderWidth: 1, flexDirection: 'row', marginLeft: 5, marginRight: 5}}>
                <Image
                    source={{uri: item.item_pic}}
                    style={styles.imageStyle}
                />
                <Text style={[styles.textStyle, {width: 110}]}>{item.item_name}</Text>
                <Text style={[styles.textStyle, {width: 100}]}>{item.item_price}</Text>
                <Text style={[styles.textStyle, {width: 50}]}>{item.item_qty}</Text>
            </View>
        );
    };

    return (
        <View>
            <StatusBar/>
            <Text style={{fontWeight: "bold"}}>Search:</Text>
            <TextInput style={{borderWidth:1, margin: 5, marginBottom: 20}} onChangeText={(text) => {FilterData(text)}}/>
            <FlatList
                data={myData}
                renderItem={renderItem}
                ListHeaderComponent={() => (
                    <View style={{ flexDirection: "row" }}>
                        <Text style={{ borderWidth: 1, marginLeft: 5, width: 120, fontWeight: "bold", textAlign: "center" }}>Picture</Text>
                        <Text style={{ borderWidth: 1, width: 115, fontWeight: "bold", textAlign: "center" }}>Name</Text>
                        <Text style={{ borderWidth: 1, width: 100, fontWeight: "bold", textAlign: "center" }}>Price</Text>
                        <Text style={{ borderWidth: 1, width: 66, fontWeight: "bold", textAlign: "center" }}>Quantity</Text>
                    </View>
                )}
            />
        </View>
    );
}

export default App;
