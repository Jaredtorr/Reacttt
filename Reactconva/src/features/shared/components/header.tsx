import React, { useState, useRef, useEffect } from "react";
import { FaSearch, FaMicrophone } from "react-icons/fa";
import Icononotifi from "../../../core/assets/icononotifi.png";
import Iconouserrs from "../../../core/assets/iconouserrs.png";
import axios from "axios";
import { useAlumnosStore } from "../../shared/components/Stores/useAlumnosStore";

interface SpeechRecognitionInterface extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: (event: any) => void;
  onerror: (event: any) => void;
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognitionInterface;
}

declare global {
  interface Window {
    SpeechRecognition: SpeechRecognitionConstructor;
    webkitSpeechRecognition: SpeechRecognitionConstructor;
  }
}

interface Tutorado {
  id: number;
  matricula: number;
  apellido_paterno: string;
  apellido_materno: string;
  permisos: number;
  email: string;
  numero: string;
  numero_tutor: string;
  fecha: string;
}

type AlumnoFromStore = {
  matricula: number; 
  nombre: string;
  apP: string;
  apM: string;
  permisos: number;
  correo: string;
  numero: string;
  numTutor: string;
};

const Header = () => {
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState<Tutorado[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { setResultados } = useAlumnosStore();
  const recognitionRef = useRef<SpeechRecognitionInterface | null>(null);
  const searchTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (searchText.trim() === "") {
      setSuggestions([]);
      return;
    }

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = window.setTimeout(() => {
      setIsSearching(true);
      console.log('Buscando:', searchText); 
      
      axios.get<Tutorado[]>(`https://json-api-pied.vercel.app/api/tutorado?search=${encodeURIComponent(searchText)}`)
        .then(response => {
          console.log('Respuesta de la API:', response); 
          const data = Array.isArray(response.data) ? response.data : [];
          console.log('Datos procesados:', data); 
          setSuggestions(data);
          setIsSearching(false);
        })
        .catch(error => {
          console.error("Error completo:", error); 
          console.error("Error response:", error.response); 
          console.error("Error message:", error.message); 
          setSuggestions([]); 
          setIsSearching(false);
        });
    }, 300);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchText]);

  const handleSearch = () => {
    if (searchText.trim() === "") return;
    
    setIsSearching(true);
    console.log('Búsqueda manual:', searchText); 
    
    axios.get<Tutorado[]>(`https://json-api-pied.vercel.app/api/tutorado?search=${encodeURIComponent(searchText)}`)
      .then(response => {
        console.log('Respuesta búsqueda manual:', response); 
        const data = Array.isArray(response.data) ? response.data : [];
        
        const alumnosConvertidos: AlumnoFromStore[] = data.map(tutorado => ({
          matricula: tutorado.matricula, 
          nombre: tutorado.nombre, 
          permisos: tutorado.permisos,
          apP: tutorado.apellido_paterno,
          apM: tutorado.apellido_materno,
          correo: tutorado.email,
          numero: tutorado.numero,
          numTutor: tutorado.numero_tutor
        }));
        
        console.log('Alumnos convertidos:', alumnosConvertidos); 
        setResultados(alumnosConvertidos);
        setIsSearching(false);
        setSearchText("");
        setSuggestions([]);
      })
      .catch(error => {
        console.error("Error en búsqueda manual:", error);
        console.error("Error response:", error.response);
        setSuggestions([]); 
        setIsSearching(false);
      });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSelectSuggestion = (tutorado: Tutorado) => {
    const alumnoConvertido: AlumnoFromStore = {
      matricula: tutorado.matricula,
      nombre: tutorado.nombre, 
      permisos: tutorado.permisos,
      apP: tutorado.apellido_paterno,
      apM: tutorado.apellido_materno,
      correo: tutorado.email,
      numero: tutorado.numero,
      numTutor: tutorado.numero_tutor
    };
    setResultados([alumnoConvertido]);
    setSearchText("");
    setSuggestions([]);
  };

  const startRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert("Tu navegador no soporta reconocimiento de voz.");
      return;
    }

    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition();

      recognition.lang = "es-ES";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.trim().replace(/[.,?!¡¿]$/, "");
        setSearchText(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error("Error en reconocimiento de voz:", event.error);
        setIsSearching(false);
      };

      recognitionRef.current = recognition;
    }

    if (recognitionRef.current) {
      recognitionRef.current.start();
    }
  };

  return (
    <div className="w-full relative flex flex-col items-start px-59 py-1 bg-white shadow">
      <div className="relative w-full max-w-md">
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
          <input
            type="text"
            placeholder="Buscar por matrícula..."
            className="bg-gray-100 focus:outline-none w-full"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {isSearching ? (
            <div className="w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <FaSearch 
              className="text-gray-500 ml-2 cursor-pointer" 
              onClick={handleSearch} 
            />
          )}
          <FaMicrophone
            className="text-gray-500 ml-2 cursor-pointer"
            onClick={startRecognition}
            title="Buscar por voz"
          />
        </div>

        {Array.isArray(suggestions) && suggestions.length > 0 && (
          <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
            {suggestions.map((tutorado) => (
              <div
                key={tutorado.id}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleSelectSuggestion(tutorado)}
              >
                <div className="font-medium">{tutorado.matricula}</div>
                <div className="text-sm text-gray-600">
                  {tutorado.apellido_paterno} {tutorado.apellido_materno}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="absolute right-6 top-3 flex items-center space-x-4">
        <img
          src={Icononotifi}
          alt="Notificaciones"
          className="w-6 h-6 object-contain cursor-pointer"
        />
        <img
          src={Iconouserrs}
          alt="Usuario"
          className="w-8 h-8 rounded-full object-cover cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Header;