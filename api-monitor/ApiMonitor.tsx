import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  ArrowDownRight,
  Forward,
  Clock9,
  TriangleAlert,
  Hourglass,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import MobileApimonitor from "./MobileApiMonitor";
import RequestPerEndpointChart from "./RequestPerEndpointChart";
import ErrorsPerEndpointGraph from "./ErrorsPerEndpointGraph";
import LatencyChart from "./LatencyChart";
import SlowerRoutesChart from "./slowerRoutesChart";
import UsedResourcesChart from "./UsedResources";
import LastAPIRequestsTable from "./LastAPIRequestsTable";

import ChartLabel from "./ChartLabel";
import { labelItems as RequestPerEndpointLabel } from "./RequestPerEndpointChart";
import { labelItems as ErrorsPerEndpointGraphLabel } from "./ErrorsPerEndpointGraph";
import { labelItems as SlowerRoutesChartLabel } from "./slowerRoutesChart";

const ApiMonitor = () => {
  const { presentationType } = useAuth();

  // Mobile version
  if (presentationType === "mobile") {
    return <MobileApimonitor />;
  }

  // Desktop/Web version
  const stats = [
    {
      title: "Total de Pedidos",
      value: "100",
      change: "+5%",
      trend: "up",
      icon: Forward,
      status: "safe",
    },
    {
      title: "API Uptime",
      value: "45%",
      change: "-50%",
      trend: "down",
      icon: Clock9,
      status: "warning",
    },
    {
      title: "Qtd.Erros",
      value: "60",
      change: "+60%",
      trend: "down",
      icon: TriangleAlert,
      status: "warning",
    },
    {
      title: "Latência Média",
      value: "300ms",
      change: "-10%",
      trend: "up",
      icon: Hourglass,
      status: "safe",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Monitor API</h1>
          <p className="text-muted-foreground">Visão geral do estado da API</p>
        </div>
        <Button>
          <ArrowUpRight className="mr-2 h-4 w-4" />
          Exportar Relatório
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const isWarning = stat.status === "warning";

          const statusColor = isWarning && "text-red-500";

          return (
            <Card
              key={stat.title}
              className="hover:shadow-md transition-shadow"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon
                  className={`h-4 w-4 ${statusColor} text-muted-foreground`}
                />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${statusColor}`}>
                  {stat.value}
                </div>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                  )}
                  <span
                    className={
                      stat.trend === "up" ? "text-green-500" : "text-red-500"
                    }
                  >
                    {stat.change}
                  </span>
                  <span>últimas 24 horas</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {/* API Requests Chart */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Total de Pedidos por Endpoint</CardTitle>
            <CardDescription>
              Pedidos realizados nas últimas 24 horas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RequestPerEndpointChart />
            <ChartLabel items={RequestPerEndpointLabel} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {/* API Errors Per Endpoint Graph*/}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Total de Erros por Endpoint</CardTitle>
            <CardDescription>
              Pedidos realizados nas últimas 24 horas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ErrorsPerEndpointGraph />
            <ChartLabel items={ErrorsPerEndpointGraphLabel} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Latency Chart*/}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Latência</CardTitle>
            <CardDescription>
              Latência média nas últimas 24 horas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LatencyChart />
          </CardContent>
        </Card>

        {/* Slower Routes Chart*/}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>TOP Routes Lentas</CardTitle>
            <CardDescription>
              Tempo de resposta médio nas últimas 24 horas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SlowerRoutesChart />
            <ChartLabel items={SlowerRoutesChartLabel} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {/*Used Resources*/}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recursos Consumidos</CardTitle>
            <CardDescription>Últimas 24 horas</CardDescription>
          </CardHeader>
          <CardContent>
            <UsedResourcesChart />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {/*Last API Requests*/}
            <LastAPIRequestsTable />
      </div>
    </div>
  );
};

export default ApiMonitor;
