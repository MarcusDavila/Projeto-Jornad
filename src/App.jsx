import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function JornadaLancamento() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold">📘 Lançamento de Jornada</h1>

        {/* Cabeçalho */}
        <Card>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
            <div>
              <label className="text-sm font-medium">Data da Jornada</label>
              <Input type="date" defaultValue="2025-08-24" />
            </div>
            <div>
              <label className="text-sm font-medium">Motorista</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">João da Silva</SelectItem>
                  <SelectItem value="2">Maria Souza</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Veículo</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="abc1234">ABC-1234 (Frota 221)</SelectItem>
                  <SelectItem value="xyz5678">XYZ-5678 (Frota 110)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabela de eventos */}
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-2">Eventos</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Início</TableHead>
                  <TableHead>Fim</TableHead>
                  <TableHead>Km Parcial</TableHead>
                  <TableHead>Motivo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>1</TableCell>
                  <TableCell><Input type="time" defaultValue="07:40" /></TableCell>
                  <TableCell><Input type="time" defaultValue="12:00" /></TableCell>
                  <TableCell><Input type="number" defaultValue="805" /></TableCell>
                  <TableCell>
                    <Select defaultValue="direcao">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="direcao">Tempo de Direção</SelectItem>
                        <SelectItem value="descanso">Descanso</SelectItem>
                        <SelectItem value="carga">Carga / Descarga</SelectItem>
                        <SelectItem value="abastecimento">Abastecimento</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>2</TableCell>
                  <TableCell><Input type="time" defaultValue="12:00" /></TableCell>
                  <TableCell><Input type="time" defaultValue="14:00" /></TableCell>
                  <TableCell><Input type="number" defaultValue="803" /></TableCell>
                  <TableCell>
                    <Select defaultValue="descanso">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="direcao">Tempo de Direção</SelectItem>
                        <SelectItem value="descanso">Descanso</SelectItem>
                        <SelectItem value="carga">Carga / Descarga</SelectItem>
                        <SelectItem value="abastecimento">Abastecimento</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
                <TableRow className="bg-gray-50">
                  <TableCell colSpan={5} className="text-center text-blue-600 cursor-pointer">+ Adicionar Evento</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Resumo de horas do dia */}
        <Card>
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-2">Resumo de Horas do Dia</h2>
            <ul className="text-sm space-y-1">
              <li>🌙 Descanso interjornada (pernoite): <b>11h00</b></li>
              <li>🚛 Horas de direção: <b>8h20</b></li>
              <li>🛑 Descanso: <b>1h30</b></li>
              <li>⏱️ Hora extra (1º/2º hora): <b>1h00</b></li>
              <li>⏱️ Hora extra (3º/4º hora): <b>0h45</b></li>
              <li>🔥 Extra 100% (Domingos e Feriados): <b>2h00</b></li>
            </ul>
          </CardContent>
        </Card>

        {/* Observações e salvar */}
        <Card>
          <CardContent className="grid gap-4 p-4">
            <div>
              <label className="text-sm font-medium">Observações</label>
              <textarea className="w-full border rounded-md p-2 h-20" placeholder="Digite aqui..." />
            </div>
            <div className="flex justify-end">
              <Button className="bg-blue-600 text-white">Salvar Jornada</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
