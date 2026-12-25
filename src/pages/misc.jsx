import React from "react";
import { Empty, Page } from "../ui/kit.jsx";
import { to } from "../ui/route.js";
export const NotFound = () => <Page title="Página não encontrada"><Empty title="Este endereço não existe" action={<a className="btn" href={to("hoje")}>Ir para Hoje</a>}>O link pode ter mudado numa atualização do app.</Empty></Page>;
