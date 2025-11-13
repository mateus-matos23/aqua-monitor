import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { FlatList, KeyboardAvoidingView, Modal, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

type Tanque = {
    id: string;
    nome: string;
    capacidade: number;
    volume: number;
};

export default function TanquesScreen() {
    const [tanques, setTanques] = useState<Tanque[]>([]);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [nome, setNome] = useState<string>("");
    const [capacidade, setCapacidade] = useState<string>("");
    const [volume, setVolume] = useState<string>("");
    const [editId, setEditId] = useState<string | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [confirmDeleteVisible, setConfirmDeleteVisible] = useState<boolean>(false);

    function openAddModal() {
        setEditId(null);
        setNome("");
        setCapacidade("");
        setVolume("");
        setModalVisible(true);
    }

    function openEditModal(tanque: Tanque) {
        setEditId(tanque.id);
        setNome(tanque.nome);
        setCapacidade(String(tanque.capacidade));
        setVolume(String(tanque.volume));
        setModalVisible(true);
    }

    function handleSaveTanque() {
        if (!nome || !capacidade || !volume) return;
        if (editId) {
            setTanques((prev) => prev.map((t) =>
                t.id === editId
                    ? { ...t, nome, capacidade: Number(capacidade), volume: Number(volume) }
                    : t
            ));
        } else {
            setTanques((prev) => [
                ...prev,
                {
                    id: Date.now().toString(),
                    nome,
                    capacidade: Number(capacidade),
                    volume: Number(volume),
                },
            ]);
        }
        setModalVisible(false);
        setNome("");
        setCapacidade("");
        setVolume("");
        setEditId(null);
    }

    function openDeleteModal(id: string) {
        setDeleteId(id);
        setConfirmDeleteVisible(true);
    }

    function handleDeleteTanque() {
        if (deleteId) {
            setTanques((prev) => prev.filter((t) => t.id !== deleteId));
        }
        setConfirmDeleteVisible(false);
        setDeleteId(null);
    }

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={styles.title}>Gerenciamento de Tanques</Text>
            {tanques.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.empty}>Nenhum tanque cadastrado.</Text>
                </View>
            ) : (
                <FlatList
                    data={tanques}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.tanqueItem}>
                            <View style={styles.tanqueInfoLeft}>
                                <View style={styles.tanqueIconContainer}>
                                    <MaterialIcons name="water" size={32} color="#007AFF" />
                                </View>
                                <View style={styles.tanqueTexts}>
                                    <Text style={styles.tanqueNome}>{item.nome}</Text>
                                    <View style={styles.tanqueDetailsRow}>
                                        <MaterialCommunityIcons name="fish" size={20} color="#555" style={{ marginRight: 4 }} />
                                        <Text style={styles.tanqueDetail}>Capacidade de peixes: <Text style={styles.tanqueDetailValue}>{item.capacidade}</Text></Text>
                                    </View>
                                    <View style={styles.tanqueDetailsRow}>
                                        <MaterialIcons name="waves" size={20} color="#555" style={{ marginRight: 4 }} />
                                        <Text style={styles.tanqueDetail}>Volume: <Text style={styles.tanqueDetailValue}>{item.volume} L</Text></Text>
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

            {/* Botão flutuante de adicionar tanque sempre visível */}
            <TouchableOpacity style={styles.fabButton} onPress={openAddModal}>
                <MaterialIcons name="add" size={32} color="#fff" />
            </TouchableOpacity>

            {/* Modal para adicionar/editar tanque */}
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
                        <Text style={styles.modalTitle}>{editId ? "Editar Tanque" : "Adicionar Tanque"}</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Nome"
                            value={nome}
                            onChangeText={setNome}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Capacidade de peixes"
                            value={capacidade}
                            onChangeText={setCapacidade}
                            keyboardType="numeric"
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Volume (L)"
                            value={volume}
                            onChangeText={setVolume}
                            keyboardType="numeric"
                        />
                        <TouchableOpacity style={styles.saveButton} onPress={handleSaveTanque}>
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
                            Tem certeza que deseja excluir este tanque?
                        </Text>
                        <View style={{ flexDirection: "row", gap: 12 }}>
                            <TouchableOpacity style={[styles.saveButton, { backgroundColor: "#FF3B30", width: 120 }]} onPress={handleDeleteTanque}>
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
    addButton: {
        display: "none", // desabilitado, substituído pelo fabButton
    },
    addButtonText: {
        display: "none", // desabilitado, substituído pelo fabButton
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
