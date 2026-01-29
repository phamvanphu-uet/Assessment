import { FC, useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Checkbox } from "react-native-paper";
import { Label } from "./Label";
import { ThemedInput } from "./ThemedInput";
import { ThemedText } from "./ThemedText";
import { KeyValue } from "../models/Common";
import { useAppTheme } from "@contexts/ThemeContext";
import { checkExistedString } from "@utils/Common.util";
import { Images, Sizes, Colors } from "@constants/index";
import { Ionicons } from "@expo/vector-icons";
import normalize from "@utils/Normalize.util";
 
interface ThemedGroupCheckboxProps {
  data: KeyValue[];
  label?: string;
  isSearch?: boolean;
  required?: boolean;
  isDivider?: boolean;
}
 
export const ThemedGroupCheckbox: FC<ThemedGroupCheckboxProps> = ({
  data,
  label,
  isSearch = true,
  required = false,
  isDivider = false,
}) => {
  const { theme } = useAppTheme();
  const [selected, setSelected] = useState<KeyValue[]>([]);
  const [search, setSearch] = useState<string>('');
  const [options, setOptions] = useState<KeyValue[]>([]);
 
  useEffect(() => {
    if (search) {
      setOptions((preVal) => {
        return data.filter(el => el.name.toLowerCase().includes(search.toLowerCase()));
      })
    } else {
      setOptions(data);
    }
  }, [search]);
 
  return (
    <View style={styles.container}>
      {
        checkExistedString(label || '') && (
          <Label label={label!} required={required} />
        )
      }
      {
        isSearch && (
          <View style={styles.blockSearch}>
            <ThemedInput
              value={search}
              left={<Ionicons style={styles.iconSearch} name="search" size={Sizes.icon} />}
              style={styles.searchInput}
              onChangeText={(text) => setSearch(text.trim())}
            />
          </View>
        )
      }
      <View>
        {
          options.map(el => {
            return (
              <View key={el.id} style={[styles.item, isDivider && { borderBottomColor: Colors[theme].border, borderBottomWidth: StyleSheet.hairlineWidth,}]}>
                <ThemedCheckbox
                  data={el}
                  checked={selected.filter(item => item.id === el.id).length > 0}
                  setChecked={(val) => {
                    let newSelected: KeyValue[];
                    if (val) {
                      newSelected = [...selected, el];
                    } else {
                      newSelected = selected.filter(item => item.id !== el.id);
                    }
                    setSelected(newSelected);
                  }}
                />
              </View>
            );
          })
        }
      </View>
    </View>
  );
}
 
interface ThemedCheckboxProps {
  data: KeyValue;
  checked: boolean,
  setChecked: (val: boolean) => void;
}
 
export const ThemedCheckbox: FC<ThemedCheckboxProps> = ({
  data,
  checked,
  setChecked,
}) => {
  const { theme } = useAppTheme();
  return (
    <View style={styles.checkboxContainer}>
      <Checkbox
        status={checked ? 'checked' : 'unchecked'}
        onPress={() => {
          setChecked(!checked);
        }}
        color={Colors[theme].primary}
      />
      <ThemedText>{data.name}</ThemedText>
    </View>
  );
}
 
const styles = StyleSheet.create({
  searchInput: {
    flex: 1,
    height: normalize(Sizes.input),
  },
  blockSearch: {
  },
  iconSearch: {
    alignSelf: 'center',
  },
  item: {
    height: normalize(Sizes.input),
    justifyContent: 'center',
  },
  container: {
    backgroundColor: 'transparent',
    gap: normalize(6),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(Sizes.gap),
    backgroundColor: 'transparent',
  },
});