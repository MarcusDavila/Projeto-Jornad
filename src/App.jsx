import React, { useState } from "react";
import {
  Truck,
  Calendar,
  User,
  Clock,
  FileText,
  Save,
  Gauge,
  Bed,
  ShipWheel,
  Coffee,
  AlertTriangle,
  CalendarOff,
  Trash2,
  PlusCircle,
} from "lucide-react";

// Cabeçalho do formulário
const JourneyHeader = ({ formData, setFormData }) => (
  <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
    <div className="p-6 border-b border-slate-200 dark:border-slate-700">
      <h2 className="flex items-center gap-3 text-xl font-bold text-slate-800 dark:text-slate-100">
        <Calendar size={22} className="text-indigo-500" />
        Informações Gerais
      </h2>
    </div>
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-6">
      <div>
        <label
          htmlFor="journeyDate"
          className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
        >
          <Calendar size={14} /> Data da Jornada
        </label>
        <input
          id="journeyDate"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
        />
      </div>
      <div>
        <label
          htmlFor="driver"
          className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
        >
          <User size={14} /> Motorista
        </label>
        <select
          id="driver"
          onChange={(e) => setFormData({ ...formData, driver: e.target.value })}
          className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
        >
          <option value="">Selecione um motorista</option>
          <option value="1">João da Silva</option>
          <option value="2">Maria Souza</option>
        </select>
      </div>
      <div>
        <label
          htmlFor="vehicle"
          className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
        >
          <Truck size={14} /> Veículo
        </label>
        <select
          id="vehicle"
          onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
          className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
        >
          <option value="">Selecione um veículo</option>
          <option value="abc1234">ABC-1234 (Frota 221)</option>
          <option value="xyz5678">XYZ-5678 (Frota 110)</option>
        </select>
      </div>
      <div>
        <label
          htmlFor="kmInicial"
          className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
        >
          <Gauge size={14} /> KM Inicial
        </label>
        <input
          id="kmInicial"
          type="number"
          placeholder="Ex: 150000"
          value={formData.kmInicial}
          onChange={(e) => setFormData({ ...formData, kmInicial: e.target.value })}
          className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
        />
      </div>
      <div>
        <label
          htmlFor="kmFinal"
          className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
        >
          <Gauge size={14} /> KM Final
        </label>
        <input
          id="kmFinal"
          type="number"
          placeholder="Ex: 150850"
          value={formData.kmFinal}
          onChange={(e) => setFormData({ ...formData, kmFinal: e.target.value })}
          className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
        />
      </div>
    </div>
  </div>
);

// Tabela de eventos (com cards em mobile, completa)
const EventsTable = ({ events, setEvents, setMessage }) => {
  const addEvent = () => {
    setEvents([...events, { id: Date.now(), start: "", end: "", km: "", reason: "" }]);
    setMessage({ type: "success", text: "Evento adicionado!" });
  };

  const removeEvent = (id) => {
    if (events.length <= 1) {
      setMessage({ type: "error", text: "Pelo menos um evento é necessário." });
      return;
    }
    setEvents(events.filter((event) => event.id !== id));
    setMessage({ type: "error", text: "Evento removido!" });
  };

  const handleEventChange = (id, field, value) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, [field]: value } : event
      )
    );
  };

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <h2 className="flex items-center gap-3 text-xl font-bold text-slate-800 dark:text-slate-100">
          <Clock size={22} className="text-indigo-500" />
          Eventos da Jornada
        </h2>
      </div>
      <div className="p-6">
        {/* Tabela para desktop */}
        <div className="hidden md:block overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-600">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-700">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600 dark:text-slate-300 w-[50px]">
                  #
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Início
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Fim
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Km Parcial
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Motivo
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600 dark:text-slate-300 w-[50px]">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {events.map((event, index) => (
                <tr
                  key={event.id}
                  className="even:bg-slate-50/50 hover:bg-indigo-50/50 dark:even:bg-slate-700/50 dark:hover:bg-indigo-900/50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-slate-600 dark:text-slate-300">
                    {index + 1}
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="time"
                      value={event.start}
                      onChange={(e) =>
                        handleEventChange(event.id, "start", e.target.value)
                      }
                      className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="time"
                      value={event.end}
                      onChange={(e) =>
                        handleEventChange(event.id, "end", e.target.value)
                      }
                      className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      placeholder="Ex: 805"
                      value={event.km}
                      onChange={(e) =>
                        handleEventChange(event.id, "km", e.target.value)
                      }
                      className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={event.reason}
                      onChange={(e) =>
                        handleEventChange(event.id, "reason", e.target.value)
                      }
                      className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
                    >
                      <option value="">Selecione o motivo</option>
                      <option value="direcao">Tempo de Direção</option>
                      <option value="descanso">Descanso</option>
                      <option value="carga">Carga / Descarga</option>
                      <option value="abastecimento">Abastecimento</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => removeEvent(event.id)}
                      disabled={events.length <= 1}
                      className={`p-2 rounded-full ${
                        events.length > 1
                          ? "text-red-500 hover:text-red-700"
                          : "text-slate-300"
                      } transition-colors`}
                      aria-label="Remover evento"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Cards para mobile, completo */}
        <div className="md:hidden space-y-4">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg shadow-sm p-4"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  Evento #{index + 1}
                </span>
                <button
                  onClick={() => removeEvent(event.id)}
                  disabled={events.length <= 1}
                  className={`p-2 rounded-full ${
                    events.length > 1
                      ? "text-red-500 hover:text-red-700"
                      : "text-slate-300"
                  } transition-colors`}
                  aria-label="Remover evento"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    <Clock size={14} /> Início
                  </label>
                  <input
                    type="time"
                    value={event.start}
                    onChange={(e) =>
                      handleEventChange(event.id, "start", e.target.value)
                    }
                    className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    <Clock size={14} /> Fim
                  </label>
                  <input
                    type="time"
                    value={event.end}
                    onChange={(e) =>
                      handleEventChange(event.id, "end", e.target.value)
                    }
                    className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    <Gauge size={14} /> Km Parcial
                  </label>
                  <input
                    type="number"
                    placeholder="Ex: 805"
                    value={event.km}
                    onChange={(e) =>
                      handleEventChange(event.id, "km", e.target.value)
                    }
                    className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    <FileText size={14} /> Motivo
                  </label>
                  <select
                    value={event.reason}
                    onChange={(e) =>
                      handleEventChange(event.id, "reason", e.target.value)
                    }
                    className="border border-slate-300 rounded-md p-2 w-full focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
                  >
                    <option value="">Selecione o motivo</option>
                    <option value="direcao">Tempo de Direção</option>
                    <option value="descanso">Descanso</option>
                    <option value="carga">Carga / Descarga</option>
                    <option value="abastecimento">Abastecimento</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={addEvent}
          className="mt-4 inline-flex items-center justify-center rounded-md px-4 py-2 font-medium text-indigo-600 border border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 dark:border-indigo-500 dark:text-indigo-400 dark:hover:bg-indigo-900 transition-all"
        >
          <PlusCircle size={16} className="mr-2" />
          Adicionar Novo Evento
        </button>
      </div>
    </div>
  );
};

// Resumo de horas (sem gráficos para evitar erros)
const Summary = () => {
  const summaryItems = [
    {
      icon: Bed,
      title: "Descanso interjornada",
      value: "11h00",
      color: "indigo",
    },
    { icon: Truck, title: "Horas de direção", value: "8h20", color: "emerald" },
    { icon: Coffee, title: "Descanso", value: "1h30", color: "sky" },
    { icon: Clock, title: "Hora extra (1º/2º)", value: "1h00", color: "amber" },
    { icon: AlertTriangle, title: "Hora extra (3º/4º)", value: "0h45", color: "orange" },
    {
      icon: CalendarOff,
      title: "Extra 100% (Feriados)",
      value: "2h00",
      color: "red",
    },
  ];

  const colors = {
    indigo:
      "bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300",
    emerald:
      "bg-emerald-100 text-emerald-600 dark:bg-emerald-900 dark:text-emerald-300",
    sky: "bg-sky-100 text-sky-600 dark:bg-sky-900 dark:text-sky-300",
    amber: "bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-300",
    orange:
      "bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300",
    red: "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300",
  };

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm h-full">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <h2 className="flex items-center gap-3 text-xl font-bold text-slate-800 dark:text-slate-100">
          <FileText size={22} className="text-indigo-500" />
          Resumo de Horas do Dia
        </h2>
      </div>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {summaryItems.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-4 p-4 bg-slate-50/70 dark:bg-slate-700/70 rounded-lg border border-slate-200 dark:border-slate-600"
          >
            <div className={`p-2 rounded-full ${colors[item.color]}`}>
              <item.icon size={20} />
            </div>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {item.title}
              </p>
              <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Observações e botão de salvar
const ObservationsAndActions = ({ observations, setObservations, onSave }) => (
  <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm h-full flex flex-col">
    <div className="p-6 flex-grow flex flex-col">
      <label
        htmlFor="observations"
        className="flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
      >
        <FileText size={14} /> Observações
      </label>
      <textarea
        id="observations"
        className="border border-slate-300 rounded-md p-2 w-full flex-grow min-h-[100px] mt-1 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
        placeholder="Digite aqui alguma observação, se necessário..."
        value={observations}
        onChange={(e) => setObservations(e.target.value)}
      />
      <div className="flex justify-end mt-4">
        <button
          onClick={onSave}
          className="inline-flex items-center justify-center rounded-md px-4 py-3 font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
        >
          <Save size={18} className="mr-2" />
          Salvar Jornada
        </button>
      </div>
    </div>
  </div>
);

// Componente Principal
export default function JornadaLancamento() {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    driver: null,
    vehicle: null,
    kmInicial: "150000",
    kmFinal: "150850",
  });

  const [events, setEvents] = useState([
    { id: 1, start: "07:40", end: "12:00", km: "450", reason: "direcao" },
    { id: 2, start: "12:00", end: "13:30", km: "475", reason: "descanso" },
    { id: 3, start: "13:30", end: "18:00", km: "500", reason: "direcao" },
  ]);

  const [observations, setObservations] = useState("");
  const [message, setMessage] = useState(null);

  const handleSave = () => {
    if (
      !formData.date ||
      !formData.driver ||
      !formData.vehicle ||
      !formData.kmInicial ||
      !formData.kmFinal
    ) {
      setMessage({ type: "error", text: "Por favor, preencha todas as informações gerais." });
      return;
    }
    console.log("Dados salvos:", { formData, events, observations });
    setMessage({ type: "success", text: "Jornada salva com sucesso!" });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <header className="flex items-center gap-4 border-b border-slate-200 dark:border-slate-700 pb-6">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
            <Truck size={32} className="text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              Lançamento de Jornada
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Sistema para registro de jornadas de motoristas
            </p>
          </div>
        </header>

        {message && (
          <div
            className={`p-4 rounded-md ${
              message.type === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {message.text}
          </div>
        )}

        <JourneyHeader formData={formData} setFormData={setFormData} />

        <EventsTable events={events} setEvents={setEvents} setMessage={setMessage} />

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          <div className="xl:col-span-3">
            <Summary />
          </div>
          <div className="xl:col-span-2">
            <ObservationsAndActions
              observations={observations}
              setObservations={setObservations}
              onSave={handleSave}
            />
          </div>
        </div>
      </div>
    </div>
  );
}