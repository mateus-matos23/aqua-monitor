import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { FlatList, KeyboardAvoidingView, Modal, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

type Peixe = {
    id: string;
    especie: string;
    tamanho: number;
    idade: number;
};

export default function PeixesScreen() {
    const [peixes, setPeixes] = useState<Peixe[]>([]);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [especie, setEspecie] = useState<string>("");
    const [tamanho, setTamanho] = useState<string>("");
    const [idade, setIdade] = useState<string>("");
    const [editId, setEditId] = useState<string | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [confirmDeleteVisible, setConfirmDeleteVisible] = useState<boolean>(false);

    function openAddModal() {
        setEditId(null);
        setEspecie("");
        setTamanho("");
        setIdade("");
        setModalVisible(true);
    }

    function openEditModal(peixe: Peixe) {
        setEditId(peixe.id);
        setEspecie(peixe.especie);
        setTamanho(String(peixe.tamanho));
        setIdade(String(peixe.idade));
        setModalVisible(true);
    }

    function handleSavePeixe() {
        if (!especie || !tamanho || !idade) return;
        if (editId) {
            setPeixes((prev) => prev.map((p) =>
                p.id === editId
                    ? { ...p, especie, tamanho: Number(tamanho), idade: Number(idade) }
                    : p
            ));
        } else {
            setPeixes((prev) => [
                ...prev,
                {
                    id: Date.now().toString(),
                    especie,
                    tamanho: Number(tamanho),
                    idade: Number(idade),
                },
            ]);
        }
        setModalVisible(false);
        setEspecie("");
        setTamanho("");
        setIdade("");
        setEditId(null);
    }

    function openDeleteModal(id: string) {
        setDeleteId(id);
        setConfirmDeleteVisible(true);
    }

    function handleDeletePeixe() {
        if (deleteId) {
            setPeixes((prev) => prev.filter((p) => p.id !== deleteId));
        }
        setConfirmDeleteVisible(false);
        setDeleteId(null);
    }

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={styles.title}>Gerenciamento de Peixes</Text>
            {peixes.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.empty}>Nenhum peixe cadastrado.</Text>
                </View>
            ) : (
                <FlatList
                    data={peixes}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.tanqueItem}>
                            <View style={styles.tanqueInfoLeft}>
                                <View style={styles.tanqueIconContainer}>
                                    <MaterialCommunityIcons name="fish" size={32} color="#007AFF" />
                                </View>
                                <View style={styles.tanqueTexts}>
                                    <Text style={styles.tanqueNome}>{item.especie}</Text>
                                    <View style={styles.tanqueDetailsRow}>
                                        <MaterialIcons name="straighten" size={20} color="#555" style={{ marginRight: 4 }} />
                                        <Text style={styles.tanqueDetail}>Tamanho: <Text style={styles.tanqueDetailValue}>{item.tamanho} cm</Text></Text>
                                    </View>
                                    <View style={styles.tanqueDetailsRow}>
                                        <MaterialIcons name="calendar-today" size={20} color="#555" style={{ marginRight: 4 }} />
                                        <Text style={styles.tanqueDetail}>Idade: <Text style={styles.tanqueDetailValue}>{item.idade} meses</Text></Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.tanqueActions}>
                                <TouchableOpacity style={styles.actionButton} onPress={() => openEditModal(item)}>
                                    <MaterialIcons name="edit" size={22} color="#007AFF" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.actionButton} onPress={() => openDeleteModal(item.id)}>
                                    <MaterialIcons name="delete" size={22} color="#FF3B30" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                />
            )}

            {/* Botão flutuante de adicionar peixe sempre visível */}
            <TouchableOpacity style={styles.fabButton} onPress={openAddModal}>
                <MaterialIcons name="add" size={32} color="#fff" />
            </TouchableOpacity>

            {/* Modal para adicionar/editar peixe */}
            <Modal
                visible={modalVisible}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : undefined}
                        style={styles.modalContent}
                    >
                        <Text style={styles.modalTitle}>{editId ? "Editar Peixe" : "Adicionar Peixe"}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Espécie"
                            value={especie}
                            onChangeText={setEspecie}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Tamanho (cm)"
                            value={tamanho}
                            onChangeText={setTamanho}
                            keyboardType="numeric"
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Idade (meses)"
                            value={idade}
                            onChangeText={setIdade}
                            keyboardType="numeric"
                        />
                        <TouchableOpacity style={styles.saveButton} onPress={handleSavePeixe}>
                            <Text style={styles.saveButtonText}>Salvar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => { setModalVisible(false); setEditId(null); }}>
                            <Text style={{ color: "#007AFF", marginTop: 16 }}>Cancelar</Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </View>
            </Modal>

            {/* Modal de confirmação de exclusão */}
            <Modal
                visible={confirmDeleteVisible}
                animationType="fade"
                transparent={true}
                onRequestClose={() => setConfirmDeleteVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { alignItems: "center" }]}>
                        <MaterialIcons name="warning" size={40} color="#FF3B30" style={{ marginBottom: 12 }} />
                        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 8, color: "#FF3B30" }}>Confirmar exclusão</Text>
                        <Text style={{ fontSize: 16, color: "#333", marginBottom: 18, textAlign: "center" }}>
                            Tem certeza que deseja excluir este peixe?
                        </Text>
                        <View style={{ flexDirection: "row", gap: 12 }}>
                            <TouchableOpacity style={[styles.saveButton, { backgroundColor: "#FF3B30", width: 120 }]} onPress={handleDeletePeixe}>
                                <Text style={styles.saveButtonText}>Excluir</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.saveButton, { backgroundColor: "#ccc", width: 140 }]} onPress={() => setConfirmDeleteVisible(false)}>
                                <Text style={[styles.saveButtonText, { color: "#333" }]}>Cancelar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 16,
        textAlign: "center",
        marginTop: 25,
    },
    emptyContainer: {
        justifyContent: "center",
        alignItems: "center",
        marginTop: 48,
        marginBottom: 24,
    },
    empty: {
        textAlign: "center",
        color: "#888",
        fontSize: 18,
        marginBottom: 24,
    },
    tanqueItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#f8faff",
        padding: 18,
        borderRadius: 16,
        marginBottom: 14,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    tanqueInfoLeft: {
        flexDirection: "row",
        alignItems: "center",
    },
    tanqueIconContainer: {
        marginRight: 14,
        backgroundColor: "#e6f0ff",
        borderRadius: 24,
        padding: 6,
        alignItems: "center",
        justifyContent: "center",
    },
    tanqueTexts: {
        flexDirection: "column",
    },
    tanqueNome: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#007AFF",
        marginBottom: 4,
    },
    tanqueDetailsRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 2,
    },
    tanqueDetail: {
        fontSize: 15,
        color: "#555",
    },
    tanqueDetailValue: {
        fontWeight: "bold",
        color: "#222",
    },
    tanqueActions: {
        flexDirection: "row",
        alignItems: "center",
    },
    actionButton: {
        backgroundColor: "#e6f0ff",
        borderRadius: 16,
        padding: 6,
        marginLeft: 8,
    },
    fabButton: {
        position: "absolute",
        right: 24,
        bottom: 118,
        backgroundColor: "#007AFF",
        borderRadius: 32,
        width: 64,
        height: 64,
        alignItems: "center",
        justifyContent: "center",
        elevation: 8,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 8,
        zIndex: 10,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        backgroundColor: "#fff",
        padding: 24,
        borderRadius: 16,
        width: 340,
        maxWidth: "90%",
        alignItems: "center",
        elevation: 8,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 16,
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        fontSize: 16,
    },
    saveButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 24,
        alignItems: "center",
        marginTop: 8,
        width: "100%",
    },
    saveButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});
