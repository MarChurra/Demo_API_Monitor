import React, { useState, useMemo } from "react";
import { Filter, RefreshCw } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface dataTypes {
  id: number;
  method: string;
  endpoint: string;
  responseTime: number;
  statusResponse: string;
  statusCode: number;
}

const data: dataTypes[] = [
  {
    id: 1,
    method: "GET",
    endpoint: "api/auth/login",
    responseTime: 145,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 2,
    method: "POST",
    endpoint: "api/auth/register",
    responseTime: 892,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 3,
    method: "POST",
    endpoint: "api/products/create",
    responseTime: 234,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 4,
    method: "PUT",
    endpoint: "api/users/123",
    responseTime: 567,
    statusResponse: "404 Not Found",
    statusCode: 404,
  },
  {
    id: 5,
    method: "DELETE",
    endpoint: "api/products/456",
    responseTime: 123,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 6,
    method: "GET",
    endpoint: "api/orders",
    responseTime: 678,
    statusResponse: "500 Internal Server Error",
    statusCode: 500,
  },
  {
    id: 7,
    method: "POST",
    endpoint: "api/users",
    responseTime: 345,
    statusResponse: "201 Created",
    statusCode: 201,
  },
  {
    id: 8,
    method: "GET",
    endpoint: "api/dashboard",
    responseTime: 1234,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 9,
    method: "PATCH",
    endpoint: "api/settings",
    responseTime: 189,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 10,
    method: "GET",
    endpoint: "api/notifications",
    responseTime: 456,
    statusResponse: "403 Forbidden",
    statusCode: 403,
  },
  {
    id: 11,
    method: "POST",
    endpoint: "api/upload",
    responseTime: 2345,
    statusResponse: "413 Payload Too Large",
    statusCode: 413,
  },
  {
    id: 12,
    method: "GET",
    endpoint: "api/profile",
    responseTime: 98,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 13,
    method: "PUT",
    endpoint: "api/orders/789",
    responseTime: 543,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 14,
    method: "DELETE",
    endpoint: "api/sessions/abc",
    responseTime: 167,
    statusResponse: "204 No Content",
    statusCode: 204,
  },
  {
    id: 15,
    method: "GET",
    endpoint: "api/analytics",
    responseTime: 789,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 16,
    method: "POST",
    endpoint: "api/feedback",
    responseTime: 234,
    statusResponse: "201 Created",
    statusCode: 201,
  },
  {
    id: 17,
    method: "GET",
    endpoint: "api/health",
    responseTime: 45,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 18,
    method: "PUT",
    endpoint: "api/preferences",
    responseTime: 345,
    statusResponse: "200 Success",
    statusCode: 200,
  },
  {
    id: 19,
    method: "GET",
    endpoint: "api/search",
    responseTime: 1567,
    statusResponse: "429 Too Many Requests",
    statusCode: 429,
  },
  {
    id: 20,
    method: "POST",
    endpoint: "api/reset-password",
    responseTime: 678,
    statusResponse: "200 Success",
    statusCode: 200,
  },
];

//Determines the color based on the response time
const getResponseTimeColor = (responseTime: number) => {
  if (responseTime < 300)
    return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
  if (responseTime <= 500)
    return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
  return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
};

const getStatusCodeColor = (statusCode: number) => {
  if (statusCode >= 200 && statusCode < 300)
    return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
  if (statusCode >= 300 && statusCode < 400)
    return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
  if (statusCode >= 400 && statusCode < 500)
    return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
  return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
};

//Determines the color based on the HTTP Method
const getMethodColor = (method: string) => {
  switch (method) {
    case "GET":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
    case "POST":
      return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
    case "PUT":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
    case "DELETE":
      return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
    case "PATCH":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
  }
};

const LastAPIRequestsTable: React.FC = () => {
  const [showSlowEndpointsOnly, setShowSlowEndpointsOnly] =
    useState<boolean>(false);

  //Filter data based on the response time
  const filteredLogs = useMemo(() => {
    return showSlowEndpointsOnly
      ? data.filter((item) => item.responseTime >= 500)
      : data;
  }, [showSlowEndpointsOnly]);

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="text-xl font-semibold">
            Últimos Pedidos à API
          </CardTitle>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <Button
              onClick={() => setShowSlowEndpointsOnly(!showSlowEndpointsOnly)}
              className="text-sm"
            >
              <Filter size={16} className="mr-2" />
              {showSlowEndpointsOnly ? "Mostrar Todos" : "Mostrar Mais Lentos"}
            </Button>
            <span className="text-sm text-muted-foreground">
              {filteredLogs.length} Registos
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="w-full overflow-x-auto border rounded-lg">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Tipo
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Endpoint
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground whitespace-nowrap">
                  Tempo de Resposta
                </th>
                <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                  Código
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-muted/50 hover:bg-muted/50"
                >
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge className={getMethodColor(item.method)}>
                      {item.method}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 font-mono text-foreground whitespace-nowrap">
                    {item.endpoint}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${getResponseTimeColor(
                        item.responseTime
                      )}`}
                    >
                      {item.responseTime}ms
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusCodeColor(
                        item.statusCode
                      )}`}
                    >
                      {item.statusResponse}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && (
            <div className="text-center py-6 text-muted-foreground">
              <RefreshCw size={24} className="mx-auto mb-2 opacity-50" />
              <p>Nenhum registo encontrado com o filtro aplicado.</p>
            </div>
          )}
        </div>

        <div className="mt-4 grid gap-2 sm:flex sm:flex-wrap sm:gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500/30 border border-green-500" />
            <span>&lt; 300ms (Rápido)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500/30 border border-yellow-500" />
            <span>300-500ms (Médio)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/30 border border-red-500" />
            <span>&ge; 500ms (Lento)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LastAPIRequestsTable;
