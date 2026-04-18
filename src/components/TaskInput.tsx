import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Keyboard,
  Platform
} from 'react-native';
import { theme } from '../constants/theme';

/**
 * COMPONENTE: TaskInput
 * 
 * Encapsula la lógica de entrada de datos (formulario).
 * Mantiene un estado local para el texto mientras el usuario escribe,
 * y se comunica con el padre solo cuando se confirma la adición.
 */
interface TaskInputProps {
  onAddTask: (task: string) => void; // Callback para enviar la tarea al App
  onSubmit?: () => void; // Función opcional ejecutada después de agregar (como cerrar un modal)
}

const TaskInput: React.FC<TaskInputProps> = ({ onAddTask, onSubmit }) => {
  const [task, setTask] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Función que procesa y envía la nueva tarea
  const handleAddTask = () => {
    // 1. Limpieza de espacios en blanco
    const trimmedTask = task.trim();
    
    // 2. Validación de seguridad para no añadir tareas vacías
    if (trimmedTask.length === 0) return;

    // 3. Comunicación: Enviamos el texto al componente Padre (App) vía Props
    onAddTask(trimmedTask);
    
    // 4. Limpieza: Dejamos el input en blanco para la siguiente entrada
    setTask('');

    // 5. UX Alternativo: Cerrar el teclado si estamos en móvil o ejecutar onSubmit
    if (Platform.OS !== 'web') {
      Keyboard.dismiss();
    }
    onSubmit?.(); // Típicamente usado para cerrar un modal
  };

  return (
    <View style={styles.container}>
      {/* 
        COMPONENT: TextInput - El campo de entrada principal
        Aquí es donde ocurre la magia de la interacción del usuario. 
      */}
      <TextInput
        // 1. Placeholder: Sugerencia visual cuando el campo está vacío
        placeholder="¿Qué necesitas hacer?"
        placeholderTextColor={theme.colors.textMuted}

        // 2. Estilos Dinámicos: Aplicamos un estilo extra (inputFocused) solo si isFocused es true
        style={[
          styles.input,
          isFocused && styles.inputFocused
        ]}

        // 3. onChangeText: Actualiza el estado local cada vez que el usuario escribe un carácter
        onChangeText={setTask}

        // 4. Value: Esto convierte al TextInput en un "Componente Controlado". 
        // Su valor siempre es igual a lo que diga el estado 'task'.
        value={task}

        // 5. Gestión de Foco: Cambiamos el estado para activar/desactivar los estilos visuales
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}

        // 6. Lanzamiento de Acción: Permite agregar la tarea al presionar "Enter" o "Hecho" en el teclado
        onSubmitEditing={handleAddTask}

        // 7. Personalización del Teclado: Cambia el texto del botón de acción del teclado móvil
        returnKeyType="done"
      />

      <TouchableOpacity
        style={[
          styles.button,
          task.trim().length === 0 && styles.buttonDisabled
        ]}
        onPress={handleAddTask}
        activeOpacity={0.8}
        disabled={task.trim().length === 0}
      >
        <Text style={styles.buttonText}>Añadir Tarea</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    backgroundColor: theme.colors.background,
    color: theme.colors.text,
    marginBottom: 16,
  },
  inputFocused: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surface,
    elevation: 4,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonDisabled: {
    backgroundColor: theme.colors.surfaceLight,
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: theme.colors.background,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },
});

export default TaskInput;