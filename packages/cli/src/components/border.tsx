export const EmptyBorder = {
    topLeft: "",
    bottomLeft: "",
    verticla: "",
    topRight: "",
    bottomRight: "",
    horizontal: "",
    bottomT: "",
    topT: "",
    cross: "",
    leftT: "",
    rightT: "",
}

export const SplitBorder = {
    border: ["left" as const, "right" as const],
    customBorderChars:{
        ...EmptyBorder,
        vertical: "|"
    }
}