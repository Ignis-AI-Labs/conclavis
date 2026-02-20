%% Copyright (C) 2026 Conclavis Contributors
%%
%% This file is part of Conclavis.
%%
%% Conclavis is free software: you can redistribute it and/or modify
%% it under the terms of the GNU Affero General Public License as published by
%% the Free Software Foundation, either version 3 of the License, or
%% (at your option) any later version.
%%
%% Conclavis is distributed in the hope that it will be useful,
%% but WITHOUT ANY WARRANTY; without even the implied warranty of
%% MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
%% GNU Affero General Public License for more details.
%%
%% You should have received a copy of the GNU Affero General Public License
%% along with Conclavis. If not, see <https://www.gnu.org/licenses/>.

-module(conclavis_relay_app).
-behaviour(application).
-export([start/2, stop/1]).

-spec start(application:start_type(), term()) -> {ok, pid()} | {error, term()}.
start(_StartType, _StartArgs) ->
    conclavis_relay_env:load(),
    conclavis_relay_instance_discovery:init(),
    Port = conclavis_relay_env:get(port),
    Dispatch = cowboy_router:compile([
        {'_', [
            {<<"/_health">>, conclavis_relay_health_handler, []},
            {<<"/api/[...]">>, conclavis_relay_http_handler, []},
            {<<"/gateway">>, conclavis_relay_ws_handler, []}
        ]}
    ]),
    {ok, _} = cowboy:start_clear(http, [{port, Port}], #{
        env => #{dispatch => Dispatch},
        idle_timeout => 120000,
        request_timeout => 60000
    }),
    lager:info("Conclavis Relay started on port ~p", [Port]),
    conclavis_relay_sup:start_link().

-spec stop(term()) -> ok.
stop(_State) ->
    ok.
