import { StyleSheet } from "react-native";
import { TAB_LABEL, TAB_LABEL_SELECTED } from "../../utilities/constants";

const Styles = StyleSheet.create({
  tablable: {
    fontSize: 14,
    fontFamily: "PoppinsBold",
    color: TAB_LABEL,
  },
  slectedtablable: {
    fontSize: 18,
    fontFamily: "PoppinsBold",
  },
  icons: {
    width: 60,
    textAlign: "center",
    marginTop: 1,
  },
  slctdicons: {
    width: 60,
    textAlign: "center",
    backgroundColor: TAB_LABEL_SELECTED,
    marginTop: 1,
    borderRadius: 30,
  },
});

export default Styles;

